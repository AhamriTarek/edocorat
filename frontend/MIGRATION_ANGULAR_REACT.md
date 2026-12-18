# Migration de l'interface E-doctorat : Angular 13 → React 19

Document de suivi. Si la session s'arrête, reprendre à la première phase dont le statut n'est pas
**VÉRIFIÉ** (section « Avancement »). Source de référence : `frontend-edoctorat-master` (Angular 13,
lue en lecture seule ; fournie dans `D:\TPS BACHELOR\JAVA2E\frontend-edoctorat-master 2.zip`).

## Réorganisation des dossiers candidat et professeur

Les dossiers `core/candidat` et `core/professeur` sont rangés par fonctionnalité de la spécification (`layout/`, `1-…`, `2-…`, …). Voir leur `README.md`. Renommage : `Sujers.jsx/.css` → `Sujets.jsx/.css` (le composant garde le nom `Sujers`). Aucun changement de comportement.

## Avancement

| Phase | Périmètre | Statut |
|---|---|---|
| 0 | Préparation (inventaire, dépendances, routage, styles, assets, base commune, mode démo) | VÉRIFIÉ |
| 1 | Espace public (public/ + shared/) | VÉRIFIÉ |
| 2 | Espace candidat (core/candidat) | VÉRIFIÉ |
| 3 | Espace professeur (core/professeur) | VÉRIFIÉ |
| 4 | Directeurs de labo, de CED et de pôle | VÉRIFIÉ |
| 5 | Scolarité | VÉRIFIÉ |

## Lancer

```
cd frontend
npm run dev          # http://localhost:5173/home/infos
```

- Mode démo : `frontend/.env.development` → `VITE_USE_MOCK=true` (données fictives, bandeau « Mode démo
  — données fictives » en bas de page). `false` = vrais appels HTTP vers `VITE_API_URL`.
- `VITE_GOOGLE_CLIENT_ID` : client ID OAuth Google (connexion des professeurs). Vide = le bouton reste
  visible et affiche un message explicatif.
- Le travail du chapitre 4 reste disponible : `/chapitre4` (application du cours) et `/chapitre4/exemples`.
- Mode démo : tout identifiant est accepté. Connexion candidat → `/candidat`, scolarité → `/scolarite`,
  boutons Professeur / Directeur de labo / Directeur de pôle / Directeur de CED de `/home/connexion` →
  rôle correspondant (jeton fictif `demo:<rôle>`).

## Routes (effectives dans l'Angular)

Les modules métier (`CoreModule`) sont importés avant `AppRoutingModule` : leurs routes sont prioritaires.
« Guard » = redirection si le groupe manque (les identifiants sont aussi effacés).

| Chemin | Composant Angular | Composant React | Guard (redirection) | Phase |
|---|---|---|---|---|
| `''` | redirectTo `home/infos` | `<Navigate>` (App.jsx) | — | 1 |
| `/home` | redirectTo `home/infos` | `PublicSpace` | — | 1 |
| `/home/infos` | Container > Main | `Container` > `Main` | — | 1 |
| `/home/description` | Container > Details | `Container` > `Details` | — | 1 |
| `/home/connexion` | Container > Connexion | `Container` > `Connexion` | — | 1 |
| `/home/candidat/login` | CandidatAuth > CandidatLogin | idem | — | 1 |
| `/home/candidat/pre-register` | CandidatAuth > CandidatPreRegister | idem | — | 1 |
| `/home/candidat/register` | CandidatAuth > CandidatRegister | idem | — | 1 |
| `/home/candidat/recover_password` | CandidatAuth > CandidatRecovery | idem | — | 1 |
| `/home/candidat/perform-reset?token=` | CandidatAuth > ResetPassword | idem | — | 1 |
| `/home/scolarite/login` | ScolariteAuth > ScolariteLogin | idem | — | 1 |
| `/candidat` | redirectTo `candidat/info_personnels` | `CandidatSpace` | — | 2 |
| `/profil` | ProfilCandidat | `ProfilCandidat` | aucun (route sans guard) | 2 |
| `/candidat/info_personnels`, `/postuler`, `/notifications`, `/demande_inscription`, `/sujets_choisies` | Candidat Container > composants | idem | IsCandidatGuard → `/home/candidat/login` | 2 |
| `/candidat/parcours` | redirectTo `parcours/baccalauréat` | idem | IsCandidatGuard | 2 |
| `/candidat/parcours/<type de diplôme>` (13 types : enum DiplomeType) | Parcours > Bac, Dut, CIngenieur, Master, MasterPro, MasterSt, Licence, LicencePro, DoctoratMedecine, Bts, Dts, Deug, Deust | idem | IsCandidatGuard | 2 |
| `/professeur` | redirectTo `professeur/sujetprof` | `ProfesseurSpace` | — | 3 |
| `/professeur/sujetprof`, `candidatprof`, `commissionprof`, `resultatprof`, `inscritsprof` | Professeur Container > ProfSujet, ProfCandidat, ProfCommission, ProfResultat, ProfInscrits | idem | IsProfessorGuard → `/home/connexion` | 3 |
| `/professeur/**` | PageNotFound | idem | IsProfessorGuard | 3 |
| `/ced` | PrincipaleCed | `CedSpace` | IsCEDGuard → `/home/connexion` | 4 |
| `/ced/sujetced`, `candidatced`, `commissionced`, `resultatced` | DirecteurCed(Sujet\|Candidat\|Commission\|Resultat) | idem | IsCEDGuard | 4 |
| `/labo` | redirectTo `/labo/sujets` | `LaboSpace` | — | 4 |
| `/labo/sujets`, `commissions`, `resultats`, `candidats`, `preselection` | MainLabo > Sujets, Commissions, Resultats, Candidats, Preselection | idem | IsDPoleGuard (is-dpole : groupe `directeur_pole`) → `/home/connexion` | 4 |
| `/pole` | redirectTo `/pole/sujets` | `PoleSpace` | — | 4 |
| `/pole/sujets`, `commission`, `communiquer`, `candidat`, `calendrier`, `inscription` | DirecteurMain > PoleSujet, PoleCommission, PoleCommuniquer, PoleCandidat, PoleCalendrier, PoleInscription | idem | IsDPoleGuard → `/home/connexion` | 4 |
| `/scolarite` | redirectTo `scolarite/candidats` | `ScolariteSpace` | — | 5 |
| `/scolarite/candidats` | Container > Candidats | idem | IsDScolariteGuard → `/home/connexion` | 5 |
| `/scolarite/**` | PageNotFound | idem | IsDScolariteGuard | 5 |
| `**` | PageNotFound | `PageNotFound` | — | 1 |
| `/chapitre4`, `/chapitre4/exemples` | — (ajout du projet) | `Chapitre4Space` | — | 0 |

Particularités de l'Angular reproduites telles quelles : `/profil` n'a pas de guard ; `/labo` est protégé par le
groupe `directeur_pole` (et non `directeur_labo`) ; les routes `professeur`, `pole`, `labo`, `ced`, `scolarite` de
`app-routing.module.ts` (guards `IsCandidatGuard`, `IsProfessorGuard`+`IsDPoleGuard`, …) sont masquées par celles
des modules métier ; `is-dlabo.guard.ts` (classe nommée aussi `IsDPoleGuard`, groupe `directeur_labo`) et `auth.guard.ts`
ne sont utilisés par aucune route.

## Composants (96)

Statuts : À FAIRE / FAIT / VÉRIFIÉ. Les chemins sont relatifs à `src/app/` (Angular) et `frontend/src/` (React).
Chaque composant React a son `.css` à côté (même contenu que le `.component.css`, sélecteurs suffixés par
`[_ngcontent-…]`/`[_nghost-…]` pour reproduire l'encapsulation d'Angular).

| # | Composant Angular | Sélecteur | Fichier Angular (src/app/…) | Fichier React (frontend/src/…) | Phase | Utilisé par | Statut |
|---|---|---|---|---|---|---|---|
| 0 | AppComponent | `app-root` | app | App.jsx (+ main.jsx) | 1 | bootstrap | VÉRIFIÉ |
| 1 | CandidatAuthComponent | `app-candidat-auth` | public/components/auth/candidat-auth/candidat-auth | public/components/auth/candidat-auth/CandidatAuth.jsx | 1 | route | VÉRIFIÉ |
| 2 | CandidatLoginComponent | `app-candidat-login` | public/components/auth/candidat-login/candidat-login | public/components/auth/candidat-login/CandidatLogin.jsx | 1 | route | VÉRIFIÉ |
| 3 | CandidatPreRegisterComponent | `app-candidat-pre-register` | public/components/auth/candidat-pre-register/candidat-pre-register | public/components/auth/candidat-pre-register/CandidatPreRegister.jsx | 1 | route | VÉRIFIÉ |
| 4 | CandidatRecoveryComponent | `app-candidat-recovery` | public/components/auth/candidat-recovery/candidat-recovery | public/components/auth/candidat-recovery/CandidatRecovery.jsx | 1 | route | VÉRIFIÉ |
| 5 | CandidatRegisterComponent | `app-candidat-register` | public/components/auth/candidat-register/candidat-register | public/components/auth/candidat-register/CandidatRegister.jsx | 1 | route | VÉRIFIÉ |
| 6 | RecoveryComponent | `app-recovery` | public/components/auth/carecovery/RecoveryComponent.ts | public/components/auth/carecovery/Recovery.jsx | 1 | — | VÉRIFIÉ |
| 7 | ResetPasswordComponent | `app-reset-password` | public/components/auth/reset-password/reset-password | public/components/auth/reset-password/ResetPassword.jsx | 1 | route | VÉRIFIÉ |
| 8 | ScolariteAuthComponent | `app-scolarite-auth` | public/components/auth/scolarite-auth/scolarite-auth | public/components/auth/scolarite-auth/ScolariteAuth.jsx | 1 | route | VÉRIFIÉ |
| 9 | ScolariteLoginComponent | `app-scolarite-login` | public/components/auth/scolarite-login/scolarite-login | public/components/auth/scolarite-login/ScolariteLogin.jsx | 1 | route | VÉRIFIÉ |
| 10 | CalendrierComponent | `[app-calendrier]` | public/components/calendrier/calendrier | public/components/calendrier/Calendrier.jsx | 1 | main | VÉRIFIÉ |
| 11 | CedComponent | `[app-ced]` | public/components/ced/ced | public/components/ced/Ced.jsx | 1 | — | VÉRIFIÉ |
| 12 | ConnexionComponent | `app-connexion` | public/components/connexion/connexion | public/components/connexion/Connexion.jsx | 1 | route | VÉRIFIÉ |
| 13 | ConseilsComponent | `[app-conseils]` | public/components/conseils/conseils | public/components/conseils/Conseils.jsx | 1 | main | VÉRIFIÉ |
| 14 | ContainerComponent | `app-container` | public/components/container/container | public/components/container/Container.jsx | 1 | route, candidat, main-prof, main-scolarite, home | VÉRIFIÉ |
| 15 | DescriptionComponent | `[app-description]` | public/components/description/description | public/components/description/Description.jsx | 1 | main | VÉRIFIÉ |
| 16 | DetailsComponent | `app-details` | public/components/details/details | public/components/details/Details.jsx | 1 | route | VÉRIFIÉ |
| 17 | FooterComponent | `[app-footer]` | public/components/footer/footer | public/components/footer/Footer.jsx | 1 | directeur-main, container | VÉRIFIÉ |
| 18 | FormationsComponent | `[app-formations]` | public/components/formations/formations | public/components/formations/Formations.jsx | 1 | main | VÉRIFIÉ |
| 19 | HeaderComponent | `[app-header]` | public/components/header/header | public/components/header/Header.jsx | 1 | main-labo, directeur-main, container, container | VÉRIFIÉ |
| 20 | HomeComponent | `[app-home]` | public/components/home/home | public/components/home/Home.jsx | 1 | route | VÉRIFIÉ |
| 21 | LaboratoiresComponent | `[app-laboratoires]` | public/components/laboratoires/laboratoires | public/components/laboratoires/Laboratoires.jsx | 1 | main | VÉRIFIÉ |
| 22 | MainComponent | `[app-main]` | public/components/main/main | public/components/main/Main.jsx | 1 | route | VÉRIFIÉ |
| 23 | WelcomeComponent | `[app-welcome]` | public/components/welcome/welcome | public/components/welcome/Welcome.jsx | 1 | main | VÉRIFIÉ |
| 24 | AlertComponent | `app-alert` | shared/components/alert/alert | shared/components/alert/Alert.jsx | 1 | choisir-sujets, notifications, sujers, directeur-ced-candidat, directeur-ced-commission, directeur-ced-resultat, directeur-ced-sujet, candidats, commissions, preselection, resultats, sujets, pole-calendrier, pole-candidat, pole-communiquer, pole-inscription, pole-sujet, prof-candidat, prof-commission, prof-inscrits, prof-resultat, prof-sujet, candidats | VÉRIFIÉ |
| 25 | OffsetpaginationComponent | `app-offsetpagination` | shared/components/offsetpagination/offsetpagination | shared/components/offsetpagination/Offsetpagination.jsx | 1 | choisir-sujets, directeur-ced-candidat, directeur-ced-resultat, directeur-ced-sujet, candidats, commissions, preselection, resultats, sujets, pole-candidat, pole-commission, pole-inscription, pole-sujet, prof-candidat, prof-inscrits, prof-resultat, candidats | VÉRIFIÉ |
| 26 | PageNotFoundComponent | `app-page-not-found` | shared/components/page-not-found/page-not-found | shared/components/page-not-found/PageNotFound.jsx | 1 | route | VÉRIFIÉ |
| 27 | SearchComponent | `[app-search]` | shared/components/search/search | shared/components/search/Search.jsx | 1 | — | VÉRIFIÉ |
| 28 | BacComponent | `[app-bac]` | core/candidat/components/bac/bac | core/candidat/2-parcours/diplomes/Bac.jsx | 2 | route | VÉRIFIÉ |
| 29 | BtsComponent | `[app-bts]` | core/candidat/components/bts/bts | core/candidat/2-parcours/diplomes/Bts.jsx | 2 | route | VÉRIFIÉ |
| 30 | CIngenieurComponent | `[app-c-ingenieur]` | core/candidat/components/c-ingenieur/c-ingenieur | core/candidat/2-parcours/diplomes/CIngenieur.jsx | 2 | route | VÉRIFIÉ |
| 31 | CandidatMainComponent | `app-candidat-main` | core/candidat/components/candidat-main/candidat-main | core/candidat/layout/CandidatMain.jsx | 2 | — | VÉRIFIÉ |
| 32 | ParcoursComponent | `[app-parcours]` | core/candidat/components/candidat-mini-header/parcours | core/candidat/layout/Parcours.jsx | 2 | route | VÉRIFIÉ |
| 33 | CandidatParcoursComponent | `[app-candidat-parcours]` | core/candidat/components/candidat-parcours/parcours | core/candidat/2-parcours/CandidatParcours.jsx | 2 | — | VÉRIFIÉ |
| 34 | CandidatComponent | `[app-candidat]` | core/candidat/components/candidat | core/candidat/layout/Candidat.jsx | 2 | app | VÉRIFIÉ |
| 35 | ChoisirSujetsComponent | `[app-choisir-sujets]` | core/candidat/components/choisir-sujets/choisir-sujets | core/candidat/3-postuler/ChoisirSujets.jsx | 2 | postuler | VÉRIFIÉ |
| 36 | ContainerComponent | `[app-container]` | core/candidat/components/container/container | core/candidat/layout/Container.jsx | 2 | route, candidat, main-prof, main-scolarite, home | VÉRIFIÉ |
| 37 | DemandeInscriptionComponent | `app-demande-inscription` | core/candidat/components/demande-inscription/demande-inscription | core/candidat/4-notifications/DemandeInscription.jsx | 2 | route | VÉRIFIÉ |
| 38 | DeugComponent | `[app-deug]` | core/candidat/components/deug/deug | core/candidat/2-parcours/diplomes/Deug.jsx | 2 | route | VÉRIFIÉ |
| 39 | DeustComponent | `[app-deust]` | core/candidat/components/deust/deust | core/candidat/2-parcours/diplomes/Deust.jsx | 2 | route | VÉRIFIÉ |
| 40 | DoctoratMedecineComponent | `[app-doctorat-medecine]` | core/candidat/components/doctorat-medecine/doctorat-medecine | core/candidat/2-parcours/diplomes/DoctoratMedecine.jsx | 2 | route | VÉRIFIÉ |
| 41 | DtsComponent | `[app-dts]` | core/candidat/components/dts/dts | core/candidat/2-parcours/diplomes/Dts.jsx | 2 | route | VÉRIFIÉ |
| 42 | DutComponent | `[app-dut]` | core/candidat/components/dut/dut | core/candidat/2-parcours/diplomes/Dut.jsx | 2 | route | VÉRIFIÉ |
| 43 | HeaderItemComponent | `[app-header-item]` | core/candidat/components/header-candidat-item/header-item | core/candidat/layout/HeaderItem.jsx | 2 | container | VÉRIFIÉ |
| 44 | InfoPersonnelsComponent | `app-info-personnels` | core/candidat/components/info-personnels/info-personnels | core/candidat/1-informations-personnelles/InfoPersonnels.jsx | 2 | route | VÉRIFIÉ |
| 45 | LicenceProComponent | `[app-licence-pro]` | core/candidat/components/licence-pro/licence-pro | core/candidat/2-parcours/diplomes/LicencePro.jsx | 2 | route | VÉRIFIÉ |
| 46 | LicenceComponent | `[app-licence]` | core/candidat/components/licence/licence | core/candidat/2-parcours/diplomes/Licence.jsx | 2 | route | VÉRIFIÉ |
| 47 | MasterProComponent | `[app-master-pro]` | core/candidat/components/master-pro/master-pro | core/candidat/2-parcours/diplomes/MasterPro.jsx | 2 | route | VÉRIFIÉ |
| 48 | MasterStComponent | `[app-master-st]` | core/candidat/components/master-st/master-st | core/candidat/2-parcours/diplomes/MasterSt.jsx | 2 | route | VÉRIFIÉ |
| 49 | MasterComponent | `[app-master]` | core/candidat/components/master/master | core/candidat/2-parcours/diplomes/Master.jsx | 2 | route | VÉRIFIÉ |
| 50 | NotificationsComponent | `app-notifications` | core/candidat/components/notifications/notifications | core/candidat/4-notifications/Notifications.jsx | 2 | route | VÉRIFIÉ |
| 51 | PostulerComponent | `app-postuler` | core/candidat/components/postuler/postuler | core/candidat/3-postuler/Postuler.jsx | 2 | route | VÉRIFIÉ |
| 52 | ProfilCandidatComponent | `app-profil-candidat` | core/candidat/components/profil-candidat/profil-candidat | core/candidat/1-informations-personnelles/ProfilCandidat.jsx | 2 | route | VÉRIFIÉ |
| 53 | SideCompteComponent | `[app-side-compte]` | core/candidat/components/side-left-compte/side-compte | core/candidat/layout/SideCompte.jsx | 2 | container | VÉRIFIÉ |
| 54 | SujersComponent | `[app-sujers]` | core/candidat/components/sujets/sujers | core/candidat/3-postuler/Sujets.jsx | 2 | route | VÉRIFIÉ |
| 55 | ContainerComponent | `[app-container]` | core/professeur/components/container/container | core/professeur/layout/Container.jsx | 3 | route, candidat, main-prof, main-scolarite, home | VÉRIFIÉ |
| 56 | HeaderProfComponent | `[app-header-prof]` | core/professeur/components/header/header-prof | core/professeur/layout/HeaderProf.jsx | 3 | container | VÉRIFIÉ |
| 57 | MainProfComponent | `[app-main-prof]` | core/professeur/components/main-prof/main-prof | core/professeur/layout/MainProf.jsx | 3 | route | VÉRIFIÉ |
| 58 | OptionsComponent | `[app-options]` | core/professeur/components/options/options | core/professeur/layout/Options.jsx | 3 | main-labo, container | VÉRIFIÉ |
| 59 | ProfCandidatComponent | `app-prof-candidat` | core/professeur/components/prof-candidat/prof-candidat | core/professeur/2-candidats/ProfCandidat.jsx | 3 | route | VÉRIFIÉ |
| 60 | ProfCommissionComponent | `[app-prof-commission]` | core/professeur/components/prof-commission/prof-commission | core/professeur/3-commissions/ProfCommission.jsx | 3 | route | VÉRIFIÉ |
| 61 | ProfInscritsComponent | `app-prof-inscrits` | core/professeur/components/prof-inscrits/prof-inscrits | core/professeur/4-inscriptions/ProfInscrits.jsx | 3 | route | VÉRIFIÉ |
| 62 | ProfResultatComponent | `[app-prof-resultat]` | core/professeur/components/prof-resultat/prof-resultat | core/professeur/3-commissions/ProfResultat.jsx | 3 | route | VÉRIFIÉ |
| 63 | ProfSujetComponent | `[app-prof-sujet]` | core/professeur/components/prof-sujet/prof-sujet | core/professeur/1-sujets/ProfSujet.jsx | 3 | route | VÉRIFIÉ |
| 64 | DirecteurCedCandidatComponent | `[app-directeur-ced-candidat]` | core/directeur-ced/components/directeur-ced-candidat/directeur-ced-candidat | core/directeur-ced/components/directeur-ced-candidat/DirecteurCedCandidat.jsx | 4 | route | VÉRIFIÉ |
| 65 | DirecteurCedCommissionComponent | `[app-directeur-ced-commission]` | core/directeur-ced/components/directeur-ced-commission/directeur-ced-commission | core/directeur-ced/components/directeur-ced-commission/DirecteurCedCommission.jsx | 4 | route | VÉRIFIÉ |
| 66 | DirecteurCedHeaderComponent | `[app-directeur-ced-header]` | core/directeur-ced/components/directeur-ced-header/directeur-ced-header | core/directeur-ced/components/directeur-ced-header/DirecteurCedHeader.jsx | 4 | principale-ced | VÉRIFIÉ |
| 67 | DirecteurCedOptionsComponent | `[app-directeur-ced-options]` | core/directeur-ced/components/directeur-ced-options/directeur-ced-options | core/directeur-ced/components/directeur-ced-options/DirecteurCedOptions.jsx | 4 | principale-ced | VÉRIFIÉ |
| 68 | DirecteurCedResultatComponent | `[app-directeur-ced-resultat]` | core/directeur-ced/components/directeur-ced-resultat/directeur-ced-resultat | core/directeur-ced/components/directeur-ced-resultat/DirecteurCedResultat.jsx | 4 | route | VÉRIFIÉ |
| 69 | DirecteurCedSujetComponent | `[app-directeur-ced-sujet]` | core/directeur-ced/components/directeur-ced-sujet/directeur-ced-sujet | core/directeur-ced/components/directeur-ced-sujet/DirecteurCedSujet.jsx | 4 | route | VÉRIFIÉ |
| 70 | MainCedComponent | `[app-main-ced]` | core/directeur-ced/components/main-ced/main-ced | core/directeur-ced/components/main-ced/MainCed.jsx | 4 | route | VÉRIFIÉ |
| 71 | PrincipaleCedComponent | `[app-principale-ced]` | core/directeur-ced/components/principale-ced/principale-ced | core/directeur-ced/components/principale-ced/PrincipaleCed.jsx | 4 | route, main-ced | VÉRIFIÉ |
| 72 | CandidatsComponent | `app-candidats` | core/directeur-labo/components/candidats/candidats | core/directeur-labo/components/candidats/Candidats.jsx | 4 | route | VÉRIFIÉ |
| 73 | CommissionsComponent | `app-commissions` | core/directeur-labo/components/commissions/commissions | core/directeur-labo/components/commissions/Commissions.jsx | 4 | route | VÉRIFIÉ |
| 74 | DirecteurLaboComponent | `app-directeur-labo` | core/directeur-labo/components/directeur-labo | core/directeur-labo/components/DirecteurLabo.jsx | 4 | — | VÉRIFIÉ |
| 75 | HeaderComponent | `[app-header]` | core/directeur-labo/components/header/header | core/directeur-labo/components/header/Header.jsx | 4 | main-labo, directeur-main, container, container | VÉRIFIÉ |
| 76 | MainLaboComponent | `app-main-labo` | core/directeur-labo/components/main-labo/main-labo | core/directeur-labo/components/main-labo/MainLabo.jsx | 4 | route | VÉRIFIÉ |
| 77 | OptionsComponent | `[app-options]` | core/directeur-labo/components/options/options | core/directeur-labo/components/options/Options.jsx | 4 | main-labo, container | VÉRIFIÉ |
| 78 | PreselectionComponent | `app-preselection` | core/directeur-labo/components/preselection/preselection | core/directeur-labo/components/preselection/Preselection.jsx | 4 | route | VÉRIFIÉ |
| 79 | ResultatsComponent | `app-resultats` | core/directeur-labo/components/resultats/resultats | core/directeur-labo/components/resultats/Resultats.jsx | 4 | route | VÉRIFIÉ |
| 80 | SujetTreeComponent | `app-sujet-tree` | core/directeur-labo/components/sujet-tree/sujet-tree | core/directeur-labo/components/sujet-tree/SujetTree.jsx | 4 | commissions | VÉRIFIÉ |
| 81 | SujetsComponent | `app-sujets` | core/directeur-labo/components/sujets/sujets | core/directeur-labo/components/sujets/Sujets.jsx | 4 | route, postuler | VÉRIFIÉ |
| 82 | DirecteurMainComponent | `app-directeur-main` | core/directeur-pole/components/directeur-main/directeur-main | core/directeur-pole/components/directeur-main/DirecteurMain.jsx | 4 | route | VÉRIFIÉ |
| 83 | DirecteurPoleComponent | `app-directeur-pole` | core/directeur-pole/components/directeur-pole | core/directeur-pole/components/DirecteurPole.jsx | 4 | route | VÉRIFIÉ |
| 84 | FooterComponent | `app-footer` | core/directeur-pole/components/footer/footer | core/directeur-pole/components/footer/Footer.jsx | 4 | directeur-main, container | VÉRIFIÉ |
| 85 | HeaderComponent | `app-header` | core/directeur-pole/components/header/header | core/directeur-pole/components/header/Header.jsx | 4 | main-labo, directeur-main, container, container | VÉRIFIÉ |
| 86 | PoleCalendrierComponent | `app-pole-calendrier` | core/directeur-pole/components/pole-calendrier/pole-calendrier | core/directeur-pole/components/pole-calendrier/PoleCalendrier.jsx | 4 | route | VÉRIFIÉ |
| 87 | PoleCandidatComponent | `app-pole-candidat` | core/directeur-pole/components/pole-candidat/pole-candidat | core/directeur-pole/components/pole-candidat/PoleCandidat.jsx | 4 | route | VÉRIFIÉ |
| 88 | PoleCommissionComponent | `app-pole-commission` | core/directeur-pole/components/pole-commission/pole-commission | core/directeur-pole/components/pole-commission/PoleCommission.jsx | 4 | route | VÉRIFIÉ |
| 89 | PoleCommuniquerComponent | `app-pole-communiquer` | core/directeur-pole/components/pole-communiquer/pole-communiquer | core/directeur-pole/components/pole-communiquer/PoleCommuniquer.jsx | 4 | route | VÉRIFIÉ |
| 90 | PoleInscriptionComponent | `app-pole-inscription` | core/directeur-pole/components/pole-inscription/pole-inscription | core/directeur-pole/components/pole-inscription/PoleInscription.jsx | 4 | route | VÉRIFIÉ |
| 91 | PoleSujetComponent | `app-pole-sujet` | core/directeur-pole/components/pole-sujet/pole-sujet | core/directeur-pole/components/pole-sujet/PoleSujet.jsx | 4 | route | VÉRIFIÉ |
| 92 | CandidatsComponent | `app-candidats` | core/scolarite/components/candidats/candidats | core/scolarite/components/candidats/Candidats.jsx | 5 | route | VÉRIFIÉ |
| 93 | ContainerComponent | `app-container` | core/scolarite/components/container/container | core/scolarite/components/container/Container.jsx | 5 | route, candidat, main-prof, main-scolarite, home | VÉRIFIÉ |
| 94 | HeaderComponent | `app-header` | core/scolarite/components/header/header | core/scolarite/components/header/Header.jsx | 5 | main-labo, directeur-main, container, container | VÉRIFIÉ |
| 95 | MainScolariteComponent | `app-main-scolarite` | core/scolarite/components/main-scolarite/main-scolarite | core/scolarite/components/main-scolarite/MainScolarite.jsx | 5 | route | VÉRIFIÉ |

## Services (24) et endpoints

Tous les appels passent par `src/services/http.js` (en-tête `Authorization: Bearer`, rafraîchissement du jeton sur 401).
URL = `VITE_API_URL` + chemin. La colonne « Phase » indique la phase où le service a été porté (tous sont portés et vérifiés).

| Service Angular | Module React | Endpoints (méthode URL) | Phase |
|---|---|---|---|
| auth/auth.service | services/authService.js | POST `/api/token/` ; POST `/api/login_scolarite/` ; POST `/api/verify-is-prof/` ; GET `/api/get-user-info/` ; POST `/api/token/refresh/` | P1 |
| auth/token-storage.service | services/tokenStorage.js | (localStorage : `tk`, `rtk`, `tkdt`, `uinfo`) | P1 |
| shared/interceptors/authorization.interceptor | services/http.js | (Bearer + refresh sur 401, hors `api/token/`, `api/register/`, `api/verify-is-prof/`) | P1 |
| public/services/http.service | services/public/httpService.js | GET `/api/formation-doctorale/` ; GET `/api/get_labo_candidat/` ; GET `/calendrierDoctorant/`, `/calendrierProfesseur/` (inutilisés) | P1 |
| public/services/calendar.service | services/public/calendarService.js | GET `/api/get-calendrier/` | P1 |
| public/services/auth/password-recovery.service | services/public/auth/passwordRecoveryService.js | POST `/api/request-password-reset/` ; PATCH `/api/perform-password-reset/` | P1 |
| public/services/auth/pre-register.service | services/public/auth/registrationDraft.js | brouillon local de pré-inscription, sans vérification d'e-mail | P1 |
| public/services/auth/register.service | services/public/auth/registerService.js | POST `/api/register/candidat/` | P1 |
| core/candidat/services/countries.service | services/candidat/countriesService.js | GET `https://countriesnow.space/api/v0.1/countries` (API externe) | P1 |
| core/candidat/services/candidat.service | services/candidat/candidatService.js | GET/PUT `/api/candidat-info/` ; GET `/api/get-candidat-profile/{id}` ; GET `/api/get-base-config/` | 2 |
| core/candidat/services/candidat-parcours.service | services/candidat/candidatParcoursService.js | GET/POST `/api/candidat-parcours/` ; PATCH/DELETE `/api/candidat-parcours/{id}/` | 2 |
| core/candidat/services/candidat-postuler.service | services/candidat/candidatPostulerService.js | GET `/api/get-published-subjects/` ; GET/POST `/api/candidat-postules/` ; DELETE `/api/candidat-postules/{id}` ; PATCH `/api/candidat-postules/{id}/` | 2 |
| core/candidat/services/candidat-notifications.service | services/candidat/candidatNotificationsService.js | GET `/api/get-candidat-notifications/` ; POST `/api/add-inscription/{sujetId}/` | 2 |
| core/professeur/services/operations.service | services/professeur/operationsService.js | GET `/api/formation-doctorale/`, `/api/get-professeurs/`, `/api/sujets/`, `/api/sujets/{id}/`, `/api/participant/`, `/api/examiner/`, `/api/inscrits/` ; POST `/api/sujets/` ; PUT/DELETE `/api/sujets/{id}/` | 3 |
| core/professeur/services/candidat-prof.service | services/professeur/candidatProfService.js | GET `/api/get-professeur-candidats/` | 3 |
| core/directeur-labo/services/labo-sujet.service | services/labo/laboSujetService.js | GET/POST `/api/sujetslabo/` ; PUT/DELETE `/api/sujetslabo/{id}/` ; GET `/api/formation-doctorale/`, `/api/get-professeurs/`, `/api/examiner/` | 4 |
| core/directeur-labo/services/operations.service | services/labo/operationsService.js | GET `/api/sujetslabo/`, `/api/labo_professeur/`, `/api/labo_candidat/`, `/api/get-sujet-candidat/{id}/` ; GET/POST `/api/commission/` ; PUT/DELETE `/api/commission/{id}/` ; PUT `/api/labo_valider_examiner/{id}/` ; POST `/api/convoque-candidat/{id}/` | 4 |
| core/directeur-ced/services/operation-ced.service | services/ced/operationCedService.js | GET `/api/formation-doctorale/`, `/api/get-professeurs/`, `/api/get-ced-sujets/`, `/api/get-ced-candidats/`, `/api/get-ced-commissions/`, `/api/get-ced-resultats/` | 4 |
| core/directeur-pole/services/pole-calendrier.service | services/pole/poleCalendrierService.js | GET `/api/get-calendrier/` ; PATCH `/api/update-canlendrier/{id}/` | 4 |
| core/directeur-pole/services/pole-candidats.service | services/pole/poleCandidatsService.js | GET `/api/get-all-candidats/` | 4 |
| core/directeur-pole/services/pole-commission.service | services/pole/poleCommissionService.js | GET `/api/get-all-commissions/` | 4 |
| core/directeur-pole/services/pole-communiquer.service | services/pole/poleCommuniquerService.js | PATCH `/api/publier-sujets/` ; POST `/api/publier-liste-attente/`, `/api/publier-liste-principale/` | 4 |
| core/directeur-pole/services/pole-inscription.service | services/pole/poleInscriptionService.js | GET `/api/get-all-inscriptions/` | 4 |
| core/directeur-pole/services/pole-sujet.service | services/pole/poleSujetService.js | GET `/api/get-all-sujets/` | 4 |
| core/scolarite/services/operations.service | services/scolarite/operationsService.js | GET `/api/scolarite/` ; PATCH `/api/scolarite/{id}/` | 5 |

Les listes paginées acceptent un paramètre `offset` (ajouté à l'URL par les services Angular).

## Dépendances ajoutées (frontend/)

| Paquet | Version | Pourquoi |
|---|---|---|
| react-router-dom | 7.18.7 | routes, guards (`ProtectedRoute`), lazy loading par espace |
| bootstrap | 5.1.3 (exacte) | même version que le build de référence (CSS + bundle JS : dropdowns, carrousels, modals) |
| bootstrap-icons | 1.8.1 (exacte) | même jeu d'icônes que la référence (1683 icônes) |
| i18next, react-i18next | 27.2.13 / 18.0.3 | équivalent de ngx-translate, mêmes fichiers JSON et mêmes clés |
| sweetalert | 2.1.2 | boîtes de dialogue (swal) des écrans des phases 2 à 4 |
| jspdf, html2canvas | 4.2.1 / 1.4.1 | génération du PDF de demande d'inscription (phase 2) |

Pas de jQuery, bootstrap-select ni react-bootstrap pour l'instant.

## Écarts volontaires avec l'Angular

- Élément racine `<app-root>` et éléments hôtes des composants (`app-container`, attributs `app-header`…) conservés dans le DOM pour que les sélecteurs CSS et le rendu restent identiques.
- `environment.API_URL` de la référence (`https://e127.0.0.1`, faute de frappe) remplacée par `VITE_API_URL`.
- Les styles du chapitre 4 (`index.css`, `App.css`) sont préfixés par `.chapitre4-racine` pour ne pas affecter l'interface E-doctorat.
- Carrousels `data-bs-ride` : démarrés par un hook (`useCarouselRide`), car Bootstrap ne les lance qu'à l'événement `load` de la page.
- Connexion Google : Google Identity Services (`services/googleAuth.js`) à la place d'`angularx-social-login` ; sans client ID, message explicatif.
- Boutons « Directeur de pôle » et « Directeur de CED » : sans action dans l'Angular ; en mode démo uniquement, ils connectent le rôle correspondant.
- Le mode démo ajoute le groupe `directeur_pole` au directeur de labo fictif, car le guard Angular de `/labo` exige ce groupe.
- `keyboard.js` (clavier virtuel arabe) chargé tel quel dans `index.html` ; `public/assets/js` est exclu du lint. Il s'attache aux champs `keyboardInput` présents à l'événement `load` : dans l'Angular c'est une course (icône visible selon le timing), dans React les écrans s'affichent après `load`, donc les icônes n'apparaissent pas.
- Formulaires de diplômes : la logique commune des 13 composants est dans un hook partagé (`useDiplomeForm`) ; les gestionnaires `onFileSelected` d'Angular de licence-pro et master référencent des contrôles inexistants (erreur JavaScript au-delà de 4 Mo) : le même comportement que bac (message + champ vidé) est appliqué.
- Doctorat en médecine : le template appelle `deleteDiplome(diplome)`, absent du composant Angular ; branché sur `DELETE /api/candidat-parcours/{id}/`.
- Prof › candidats : le template Angular lit `candidats` (propriété absente du composant : erreur à l'exécution, pagination jamais affichée) ; React utilise une liste vide pour le même rendu (la liste affichée est `candidats_`).
- Directeurs : l'Angular lit `candidats` dans pole-inscription (propriété absente) ; React affiche le tableau sans pagination. Les valeurs objet affichées par `{{ }}` (ex. `c.sujet["coDirecteur"]`) sont converties en texte comme Angular (`[object Object]`) pour éviter un plantage React.
- Les `<form>` sans `(ngSubmit)` n'envoient plus rien (NgForm d'Angular) : `onSubmit` avec `preventDefault`.
- `/pole/inscription` : le build Angular de 2022 (`dist.zip`) est vide ; la source contient le tableau (React suit la source).
- Tableaux (`/candidat/postuler`, labo/sujets, CED/sujets) : le loader affiché pendant le chargement est placé dans `<tbody><tr><td>` (un `<div>` direct dans `<table>` est refusé par React).
- Fenêtres modales : `NgbModal` reproduit le balisage de ng-bootstrap (`ngb-modal-backdrop`, `ngb-modal-window`) sans animation.
- Les URL des parcours (`/candidat/parcours/diplome d'études…`) : l'apostrophe reste brute dans les liens, comme Angular ; saisie `%27` acceptée.

## Vérifications

### Phase 0 et 1 (espace public) — VÉRIFIÉ

- `npm run lint` : 0 erreur, 0 avertissement. `npm run build` : OK.
- 10 routes publiques ouvertes dans Edge headless : aucune erreur console ; texte identique à la référence Angular (build `dist.zip` servi sur le port 4200), sauf `/home/infos` où React affiche les données de démonstration (l’Angular reste sur « loading » faute de backend). Captures côte à côte : `%TEMP%\edoc-compare\`.
- Langues fr / ar / eng / ce : le menu change et revient en fr.
- Formulaires : validation (bouton désactivé tant que le formulaire est invalide), connexion candidat → `/candidat`, scolarité → `/scolarite`, pré-inscription → formulaire complet sans confirmation d'e-mail.
- `/`, `/home` → `/home/infos` ; `/chapitre4` et `/chapitre4/exemples` fonctionnent.

### Phase 2 (espace candidat) — VÉRIFIÉ

- `npm run lint` : 0 erreur, 0 avertissement. `npm run build` : OK.
- Références : le build Angular de `dist.zip` (port 4200) dont les appels API sont interceptés par le navigateur de test avec les mêmes données fictives que le mode démo React. Captures : `%TEMP%\edoc-compare\p2\`.
- 19 routes candidat (info_personnels, postuler, notifications, demande_inscription, sujets_choisies, /profil, 13 formulaires de diplômes) : URL finale, texte affiché identiques à l’Angular, aucune erreur console React.
- Guards : non connecté et mauvais rôle → `/home/candidat/login`, identifiants effacés ; `/candidat` sans session → `/home/candidat/login`.
- Scénarios : changement de langue fr/ar ; Bac (validation, enregistrement avec fichiers, rechargement des valeurs, fichier > 4 Mo refusé) ; postuler (3 sujets max, cases bloquées, compteur, recherche) ; sujets choisis ; notifications (fenêtre « constitution du dossier », Échap) ; génération du PDF de demande d’inscription ; déconnexion → `/home/connexion`.

### Phase 3 (espace professeur) — VÉRIFIÉ

- `npm run lint` : 0 erreur, 0 avertissement. `npm run build` : OK.
- 7 routes (`/professeur` → `/professeur/sujetprof`, les 5 écrans, `/professeur/**` → 404 dans le conteneur) : URL finale et texte identiques à l’Angular (appels API interceptés avec les mêmes données fictives), aucune erreur console React. Captures : `%TEMP%\edoc-compare\p3\`.
- Guards : non connecté et mauvais rôle (candidat) → `/home/connexion`, identifiants effacés (React et Angular).
- Scénarios : liste des sujets ; ajout (fenêtre modale, validation : titre ≥ 2 caractères, confirmer désactivé tant que le formulaire est invalide) ; modification (champs préremplis) ; suppression ; Échap ferme la fenêtre ; navigation de la barre d’options ; « voir profil » → `/candidat/profil;id=…` (page 404, comme l’Angular) ; menu déroulant Bootstrap ; déconnexion ; bouton « Professeur » du mode démo.

### Phase 4 (directeurs de labo, de CED et de pôle) — VÉRIFIÉ

- `npm run lint` : 0 erreur, 0 avertissement. `npm run build` : OK.
- 20 routes (`/labo`, `/pole`, `/ced` et leurs pages, 404) comparées à l’Angular (appels API interceptés, mêmes données fictives) : URL finale et texte identiques, aucune erreur console React, **sauf** `/pole/inscription` : le build Angular de 2022 (`dist.zip`) affiche une page vide alors que la source `pole-inscription.component.html` contient le tableau, que React reproduit. Captures : `%TEMP%\edoc-compare\p4\`.
- Guards (React et Angular) : mauvais rôle, non connecté, directeur_labo sans directeur_pole sur `/labo` → `/home/connexion`, identifiants effacés.
- Scénarios : labo/sujets (filtre, ajout par fenêtre modale, suppression avec sweetalert) ; labo/commissions (fenêtre xl, arbre des sujets par professeur, choix d’un sujet et d’un professeur, confirmer activé, Échap) ; labo/présélection (fenêtre des candidats, validation) ; pôle/sujets (filtre), calendrier (mise à jour), communiquer (publier) ; déconnexion ; bouton « Directeur du laboratoire » du mode démo → `/professeur`, puis accès à `/labo`.

### Phase 5 (scolarité) — VÉRIFIÉ

- `npm run lint` : 0 erreur, 0 avertissement. `npm run build` : OK.
- `/scolarite`, `/scolarite/candidats`, `/scolarite/inconnu` : URL et texte identiques à l’Angular, console propre. Guards identiques (non connecté / mauvais rôle → `/home/connexion`).
- Scénarios : liste des dossiers, statuts valide / non valide, double clic → fenêtre xl, boutons désactivés tant que la remarque est vide, validation, remarque préremplie, invalidation, déconnexion, connexion scolarité en mode démo.
- Régression finale des phases 1 à 3 après les phases 4 et 5 : mêmes résultats (37/38 — écart attendu sur `/home/infos`, 83/83, 47/47).

## Connexion au backend Spring Boot (candidat + professeur)

`.env.development` : `VITE_USE_MOCK=false`, `VITE_API_URL=http://localhost:8080`, `VITE_GOOGLE_CLIENT_ID` (client ID public). Mode démo toujours disponible (`VITE_USE_MOCK=true`). Détail de l'API : `docs/API_EDOCTORAT.md`.

### Écarts justifiés par la spécification du professeur (fonctions sans écran dans l'Angular)

- **Prof › commissions** : boutons « examiner » (fenêtre : notes dossier / entretien, décision, `PATCH /api/examiner/{id}/`), « convoquer » et « publier les résultats » (`POST /api/participant/{id}/notifier/`). Style Bootstrap des écrans existants.
- **Prof › sujets** : bouton « PV » (`GET /api/sujets/{id}/pv/` : PDF téléchargé).
- **Fichiers PDF protégés** (`/media/cv|diplomes|postules`) : le lien ouvre le fichier avec le jeton (Blob) au lieu d'un `<a href>` simple, qui ne peut pas envoyer l'en-tête Authorization (`services/mediaDownload.js`).
- **Connexion Google** : si l'invite One Tap n'est pas affichée, le bouton officiel Google s'ouvre dans une petite fenêtre ; annuler ne lève aucune erreur.
- **Utilisateur courant** : `saveUserInfo` diffuse l'utilisateur dès la connexion (l'Angular ne le diffuse qu'à la mise à jour du profil, ce qui laissait le menu sans nom jusqu'au rechargement).
- **Vérifications réelles** (backend + frontend) : parcours candidat 26/26, espace professeur 16/16 (voir `docs/API_EDOCTORAT.md`).

## Outils de vérification (hors projet)

Scripts Playwright (Edge headless) dans `%TEMP%\edoc-tools\` (phase1.cjs … phase5.cjs) et captures côte à côte dans `%TEMP%\edoc-compare\`. Référence Angular : build de `dist.zip` (extrait dans `%TEMP%\edoc-angular-ref\`) servi par `serve-static.cjs` sur le port 4200, ses appels API étant interceptés par le navigateur de test avec les mêmes données fictives que le mode démo. Le projet Angular n'a pas pu être recompilé (voir 0.2 de la demande) : seul le build de 2022 sert de référence visuelle.

## Côté backend Spring Boot pour passer à `VITE_USE_MOCK=false`

Le backend actuel n'expose que `/test/*` et la page `/home`. Il faudra (format Django REST / JWT attendu par le front,
voir la table des services ci-dessus pour chaque méthode et URL) : authentification (`/api/token/`, `/api/token/refresh/`,
`/api/get-user-info/`, `/api/login_scolarite/`, `/api/verify-is-prof/`), inscription (`/api/register/candidat/`,
`/api/verify-token/` pour la réinitialisation, `/api/request-password-reset/`, `/api/perform-password-reset/`), données publiques
(`/api/get-calendrier/`, `/api/formation-doctorale/`, `/api/get_labo_candidat/`), puis les endpoints des espaces candidat,
professeur, labo, CED, pôle et scolarité listés ci-dessus. Réponses paginées au format `{count, next, previous, results}`,
CORS autorisant `http://localhost:5173`. Ne pas coder ces endpoints maintenant.
