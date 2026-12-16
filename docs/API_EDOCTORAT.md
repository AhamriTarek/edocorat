# API eDoctorat (Spring Boot) — espaces Candidat et Professeur

État : **terminé** (phases 0 à 7). 28 tests JUnit verts ; lint et build du frontend OK ; parcours réels vérifiés (candidat 26/26, professeur 16/16).

## 1. Architecture

```
React (5173) ──JWT Bearer──▶  Spring Boot (8080)
                              ├─ chaîne @Order(1) : /api/** et /media/**  (JWT, sans session ni CSRF, CORS 5173, erreurs JSON)
                              └─ chaîne @Order(2) : tout le reste (formLogin, /, /home, /logout, /test/*)  — inchangée
```

- **Deux chaînes de sécurité** : `ApiSecurityConfig` (nouvelle, `securityMatcher("/api/**","/media/**")`) et `WebSecurityConfig`
  (existante, simplement passée en `@Order(2)`). Les routes `/test/*`, `/`, `/home`, `/login`, `/logout` se comportent comme avant
  (tests `RoleTestControllerTest`, `ChaineHistoriqueTest`).
- **JWT HS256** (`JwtConfig`, `JwtService`, pile Spring uniquement : Nimbus encoder/decoder, pas de jjwt). Access 30 min, refresh 24 h.
  Claims : `sub` (id utilisateur), `type` (`access`/`refresh`), `email`, `groups` (`candidat`, `professeur`, `directeur_*`…), `roles`
  (`ROLE_*`, source des autorités). Un jeton de refresh est refusé comme jeton d'accès. Secret : variable `EDOC_JWT_SECRET`
  (≥ 32 caractères) ; absente en dev → clé aléatoire + avertissement (les jetons tombent au redémarrage).
- **OAuth2 Google par ID token** (`NimbusGoogleIdTokenVerifier`) : signature RS256 via https://www.googleapis.com/oauth2/v3/certs,
  émetteur `accounts.google.com`/`https://accounts.google.com`, audience = `edoc.google.client-id`, expiration, `email_verified`.
  Aucun secret client n'est utilisé ni stocké. L'e-mail doit correspondre à un `Professeur` (via `auth_user.email`).
- **Routes publiques** : `POST /api/token/`, `token/refresh/`, `confirm-email/`, `verify-token/`, `register/candidat/`, `verify-is-prof/`,
  `login_scolarite/` (non implémentée), `request-password-reset/`, `PATCH perform-password-reset/`, `GET formation-doctorale/`,
  `get-base-config/`, `get-calendrier/`, `get_labo_candidat/`, `GET /media/photos/**`. Sur ces routes un en-tête `Authorization`
  (même expiré) est ignoré : c'est ce que fait l'intercepteur de l'interface lors du refresh.
- **Erreurs JSON** (`ApiExceptionHandler`, limité au package `api`) : `{status, detail, code?, errors?}` en français (400 validation avec
  détail par champ, 401, 403, 404, 409, fichier trop gros, multipart invalide).
- **Pagination Django REST** (`Paging`) : `?limit=&offset=` (défaut 50) → `{count, next, previous, results}` avec URLs absolues.
- **Fichiers** (`FileStorageService`) : `uploads/{photos,cv,diplomes,postules}/<uuid>.<ext>`, 5 Mo max, type vérifié sur le contenu
  (signature PNG/JPEG pour les photos, `%PDF-` pour les PDF). Le chemin renvoyé est `/media/<dossier>/<uuid>.<ext>` (l'interface fait `API_URL + chemin`).
  **Choix d'accès** (`MediaController`) : les *photos* sont lisibles sans jeton (balise `<img>` ne peut pas envoyer d'en-tête ; noms
  aléatoires non devinables) ; les *PDF* (cv, diplômes, pièces de candidature) exigent un jeton et ne sont servis qu'au candidat propriétaire,
  à l'admin et aux professeurs concernés (règle `AccessService`). L'interface les ouvre donc avec le jeton (Blob).
- **E-mails** (`MailService`) : `ConsoleMailService` (`edoc.mail.mode=console`) écrit destinataire, objet et lien dans les logs et dans
  `logs/mails.log`. Un vrai SMTP pourra être branché en ajoutant une autre implémentation.
- **Règle d'accès aux candidats** (`AccessService`) : un professeur voit un candidat s'il a postulé à l'un de ses sujets (directeur ou
  co-directeur) ou s'il est dans une commission dont il est membre.

### Fichiers créés / modifiés (backend)
- Créés — `config/` : `EdocProperties, JwtConfig, ApiSecurityConfig, DemoDataInitializer` ; `api/` : `ApiException, ApiExceptionHandler, Paging, Dto,
  AuthController, AccountController, CandidatApiController, ProfesseurApiController, PublicApiController, MediaController` ;
  `service/` : `JwtService, CurrentUser, AccessService, AccountService, CandidatService, ProfesseurService, PvService, FileStorageService,
  MailService, ConsoleMailService, GoogleIdTokenVerifier, NimbusGoogleIdTokenVerifier` ; `model/` : `Laboratoire, Diplome, Annexe, Commission,
  Examiner, Inscription, Notification, EmailToken` ; `repository/` : 15 repositories ; tests dans `src/test/java/.../api/` (+ `application-test.properties`).
- Modifiés — `WebSecurityConfig` (`@Order(2)` seulement), `DataInitializer` (`@Order(1)` + 6 rôles), `UserRepository` (2 méthodes), `pom.xml`
  (resource-server, validation, openpdf 2.0.3, h2 en test), `application.properties`, `.gitignore` (`uploads/`, `logs/`).
- Aucune table ni colonne existante n'a été supprimée ou renommée ; aucune requête SQL d'écriture manuelle (Hibernate `ddl-auto=update` et code applicatif).

## 2. Table des endpoints

Rôles : « — » = public, « auth » = tout utilisateur connecté. Les tests sont dans `CandidatApiTest` (C), `ProfesseurApiTest` (P), `ChaineHistoriqueTest` (H).

| Méthode | URL | Rôle | Corps → réponse | Règles métier | Test |
|---|---|---|---|---|---|
| POST | `/api/token/` | — | `{username\|email, password}` → `{access, refresh}` | 401 « Informations d'identification incorrectes fournies » | C |
| POST | `/api/token/refresh/` | — | `{refresh}` → `{access}` | refresh invalide/expiré → 401 | C, H |
| GET | `/api/get-user-info/` | auth | → `{nom, prenom, email, pathPhoto, groups, misc}` | `groups` = rôles sans `ROLE_`, minuscules | C, P |
| POST | `/api/verify-is-prof/` | — | `{token}` (ID token Google) → AuthProf `{email, nom, prenom, pathPhoto, groups, refresh, access, grade, nombreProposer, nombreEncadrer}` | jeton invalide 401 ; e-mail sans professeur 403 | P |
| POST | `/api/confirm-email/` | — | `{email, nom, prenom, origin}` → `{}` | e-mail déjà utilisé 400 `email_exists` ; jeton 24 h ; mail console (lien limité au site de l'application) | C |
| POST | `/api/verify-token/` | — | `{token}` → `{nom, prenom, email}` | invalide/expiré/utilisé → 400 ; marque l'inscription « vérifiée » | C |
| POST | `/api/register/candidat/` | — | champs du formulaire (voir §3) → 201 | e-mail confirmé requis ; mot de passe ≥ 8 ; CNE/e-mail existants 409 `cne_exists`/`email_exists` ; crée `auth_user` (`{bcrypt}`, `ROLE_CANDIDAT`) + `Candidat` ; jeton à usage unique | C |
| POST | `/api/request-password-reset/` | — | `{email, redirectUrl}` → `{}` | réponse identique si le compte n'existe pas | C |
| PATCH | `/api/perform-password-reset/` | — | `{password, token}` → `{}` | usage unique, 24 h, mot de passe ≥ 8 | C |
| GET / PUT | `/api/candidat-info/` | candidat | Candidat / multipart (champs + `pathPhoto`, `pathCv`) | champs obligatoires non vidables ; CNE unique ; photo PNG/JPEG, CV PDF, 5 Mo | C |
| GET | `/api/get-base-config/` | — | → Config (`max_sujet_postuler`, dates) | propriétés `edoc.config.*` | C |
| GET / POST | `/api/candidat-parcours/` | candidat | Result<Diplome> / multipart (champs + `diplomeFile`, `releveFile`) | ne voit que ses diplômes ; type ∈ DiplomeType, mention ∈ MentionEnum, moyenne 0–20, PDF obligatoires, un diplôme par type (409) | C |
| PATCH / DELETE | `/api/candidat-parcours/{id}/` | candidat | multipart partiel / — | uniquement ses diplômes (404 sinon) | C |
| GET | `/api/get-published-subjects/` | candidat | Result<Sujet> | sujets publiés seulement | C |
| GET / POST | `/api/candidat-postules/` | candidat | Result<Postuler> / `{sujet}` → `{id, sujet, pathFile, candidat}` | **max 3** (400 « plus de 3 sujets »), pas de doublon (409), sujet publié | C |
| DELETE | `/api/candidat-postules/{id}` | candidat | — | uniquement les siennes | C |
| PATCH | `/api/candidat-postules/{id}/` | candidat | multipart `pathFile` (PDF) | uniquement les siennes | C |
| GET | `/api/get-candidat-notifications/` | candidat | Result<Notification> (+ `selected`) | plus récentes d'abord | C, P |
| POST | `/api/add-inscription/{sujetId}/` | candidat | → Inscription | seulement si accepté (« Liste principale ») sur ce sujet ; pas de doublon | C, P |
| GET | `/api/formation-doctorale/` | — | Result<FormationDoctorale> | `ced` = `{id, titre}` | P |
| GET | `/api/get-professeurs/` | professeur | Result<Professeur> | | P |
| GET / POST | `/api/sujets/` | professeur | Result<Sujet> / `{titre, description, formationDoctoraleId, coDirecteurId?}` | ne voit que ses sujets ; titre/description ≤ 255 (colonnes existantes) ; `publier=false` à la création | P |
| GET / PUT / DELETE | `/api/sujets/{id}/` | professeur | Sujet | uniquement les siens (404) ; suppression refusée (409) si candidatures | P |
| GET | `/api/sujets/{id}/pv/` | professeur | → PDF (`application/pdf`) | sujet à lui (directeur/co-directeur) ou d'une commission dont il est membre, sinon 403 | P |
| GET | `/api/get-professeur-candidats/` | professeur | Result<Postuler> | candidats ayant postulé à SES sujets | P |
| GET | `/api/participant/` | professeur | → tableau de Commission | commissions dont il est membre | P |
| GET | `/api/examiner/` | professeur | Result<Examiner> | commissions dont il est membre | P |
| PATCH | `/api/examiner/{id}/` | professeur | `{noteDossier, noteEntretien, decision, valider}` | membre seulement ; notes 0–20 ; décision ∈ ExaminerEnum (ajout hors Angular) | P |
| POST | `/api/participant/{id}/notifier/` | professeur | `{type: COMMISSION\|RESULTAT}` → `{notified}` | membre seulement ; crée les notifications (sans doublon) + mail console (ajout hors Angular) | P |
| GET | `/api/inscrits/` | professeur | Result<Inscription> | inscriptions sur ses sujets | P |
| GET | `/api/get-candidat-profile/{id}` | professeur | Candidat + `diplomes[]` | candidat de ses sujets OU de ses commissions, sinon 403 | P |
| GET | `/media/photos/{f}` | — | image | publique | C |
| GET | `/media/{cv\|diplomes\|postules}/{f}` | auth | PDF | propriétaire, admin, professeur concerné | C |
| GET | `/api/get-calendrier/`, `/api/get_labo_candidat/` | — | tableau / Result | données publiques de l'accueil | — |

## 3. Correspondance modèles TypeScript → entités JPA

| Modèle TS | Entité (table) | Champs particuliers |
|---|---|---|
| UserInfo / AuthProf / Token | `User` (`auth_user`) + `Professeur` | `nom`=last_name, `prenom`=first_name ; `groups` dérivés des rôles |
| Candidat | `Candidat` (`candidat_candidat`), `User`, `Pays` | `pays` = nom ; `situation_familiale` ; `fonctionnaire` « oui »/« non » ; `nom`, `prenom`, `email` via `User` |
| Diplome, Annexe | `Diplome` (`candidat_diplome`), `Annexe` (`candidat_annexe`) | `moyen_generale` ; annexes `diplome` / `releve` |
| Postuler | `Postuler` (`candidat_postuler`) | unique (candidat, sujet) |
| Sujet, FormationDoctorale, CED, Professeur | `Sujet`, `FormationDoctorale`, `Ced`, `Professeur` | `ced` de la formation = `{id, titre}` |
| Commission, Participe | `Commission` (`professeur_commission` + `professeur_commission_professeurs`) | `sujets` = sujets examinés ; `heure` `HH:mm:ss` |
| Examiner | `Examiner` (`professeur_examiner`) | `cne` dérivé du candidat |
| Inscription | `Inscription` (`professeur_inscription`) | |
| Notification | `Notification` (`candidat_notification`) | `type` RESULTAT / COMMISSION |
| Laboratoire | `Laboratoire` (`professeur_laboratoire`) | |
| PreRegistration | `EmailToken` (`auth_email_token`) | inscription et réinitialisation |
| Config | `edoc.config.*` | |

Rôles en base : `ROLE_CANDIDAT, ROLE_PROFESSEUR, ROLE_DIRECTEUR_LABO, ROLE_DIRECTEUR_CED, ROLE_DIRECTEUR_POLE, ROLE_DIRECTEUR_SCOLARITE` (+ `ROLE_ADMIN`, `ROLE_USER` existants).

## 4. Variables et propriétés

| Nom | Rôle | Défaut |
|---|---|---|
| `EDOC_JWT_SECRET` (variable d'environnement) | secret HMAC des JWT (≥ 32 car.) | absente → clé aléatoire au démarrage |
| `edoc.google.client-id` | audience attendue des ID tokens Google (public) | client ID du projet |
| `edoc.mail.mode` | `console` (logs + `logs/mails.log`) | `console` |
| `edoc.uploads-dir` | dossier des fichiers (`uploads/`) | `uploads` |
| `edoc.frontend-url` | origine CORS et base des liens des e-mails | `http://localhost:5173` |
| `edoc.max-sujets`, `edoc.token-hours`, `edoc.jwt.*`, `edoc.config.*` | règles et durées | 3, 24 h, 30 min / 24 h |
| `edoc.demo-data.enabled`, `edoc.demo.professor-email` | données de démonstration (dev) | `true`, e-mail du professeur de test |
| `server.tomcat.max-part-count` | formulaires multipart volumineux | 100 |
| `JAVA_TOOL_OPTIONS=-Djavax.net.ssl.trustStoreType=Windows-ROOT` | si `spring-boot:run` ne peut pas joindre `googleapis.com` (PKIX, interception TLS) : `spring-boot:run` lance une JVM séparée qui ne lit pas `.mvn/jvm.config` | à définir avant `mvn spring-boot:run` |

Lancement : `mvn spring-boot:run` (avec `JAVA_TOOL_OPTIONS` si besoin) puis `cd frontend && npm run dev` → http://localhost:5173/home/infos.

## 5. Comptes de démonstration et procédure de test manuel

Données créées au démarrage (idempotent, « Démo », aucune donnée réelle) : 1 CED, 1 établissement, 2 laboratoires, 2 formations doctorales,
2 professeurs, **5 sujets publiés** (3 du professeur de test), 2 candidats, leurs diplômes et candidatures, 1 commission (le professeur de test
en est membre) avec un candidat à examiner, 3 lignes de calendrier.

- **Candidats démo** : `candidat1@demo.local`, `candidat2@demo.local` — mot de passe aléatoire affiché **une seule fois** dans les logs
  du backend à leur création (message « COMPTE DÉMO créé »). S'il est perdu : « mot de passe oublié » (lien dans `logs/mails.log`).
- **Créer un compte candidat** : http://localhost:5173/home/candidat/pre-register → saisir e-mail, nom, prénom → ouvrir `logs/mails.log`,
  copier le lien `…/home/candidat/register?token=…` → compléter le formulaire → connexion sur `/home/candidat/login`.
- **Professeur de test** : se connecter avec **<votre-gmail>** sur http://localhost:5173/home/connexion → bouton *Professeur*
  (invite Google ; sinon fenêtre avec le bouton Google). Prérequis dans la console Google Cloud : l'adresse est dans « Utilisateurs test » et
  `http://localhost:5173` figure dans les « Origines JavaScript autorisées » du client OAuth. Redirection vers `/professeur`.
- Le second professeur de démo (`prof2.demo@demo.local`) n'a pas de compte Google : mot de passe via « mot de passe oublié » puis `POST /api/token/`.
- Mode démo sans backend : `VITE_USE_MOCK=true`.

## 6. Résultats

- `mvn test` : **28 tests, tous verts** (11 candidat, 8 professeur, 4 chaîne historique/API, 4 `RoleTestControllerTest`, 1 `EdocoratApplicationTests`).
  Les tests d'API utilisent le profil `test` (H2 en mémoire, jamais `edocorat_db`) et un faux vérificateur Google : aucun appel réel à Google.
- Frontend : `npm run lint` 0 avertissement ; `npm run build` OK.
- Vérification navigateur (Edge headless, backend réel) : parcours candidat **26/26** (accueil, pré-inscription, lien du mail console, inscription,
  erreur de mot de passe, connexion, photo, diplôme avec PDF, 3 candidatures puis 4e refusée en 400, notifications, refresh automatique du jeton,
  bouton Google : script GSI chargé et invite affichée) ; espace professeur **16/16** (session obtenue par mot de passe oublié) : sujets, PV (vrai PDF),
  commissions, examiner, notifier (+ `logs/mails.log`), candidats, résultats, inscrits.
- Non automatisable : la connexion Google elle-même (consentement dans le navigateur).

## 7. Ce qui reste pour les autres rôles

Non implémentés côté backend (l'interface les appelle encore en mode démo) : **directeur de laboratoire** (`sujetslabo`, `commission`, `labo_professeur`,
`labo_candidat`, `get-sujet-candidat`, `labo_valider_examiner`, `convoque-candidat`), **directeur de CED** (`get-ced-*`), **directeur de pôle**
(`get-all-*`, `publier-sujets`, `publier-liste-*`, `update-canlendrier`), **scolarité** (`login_scolarite`, `scolarite/`). Conséquence notable :
les sujets proposés par les professeurs restent `publier=false` tant que le directeur de pôle ne les publie pas (`PATCH /api/publier-sujets/`) ;
seuls les sujets de démonstration sont publiés. Limites connues : `titre`/`description` des sujets limités à 255 caractères (colonnes existantes).
