# eDoctorat

Plateforme de gestion des candidatures au doctorat — USMBA, EST Fès, filière GL (Génie Logiciel).

- **Backend** : Spring Boot 4, Spring Security 7 (JWT + connexion Google par ID token), JPA/Hibernate, MySQL **ou** PostgreSQL.
- **Frontend** : React 19 + Vite (migration de l'interface Angular d'origine), dans `frontend/`.
- **Espaces** : candidat et professeur branchés sur l'API ; les autres rôles fonctionnent en mode démonstration côté interface.

## Structure

```
src/main/java/com/edocorat/edocorat/
  config/       sécurité (2 chaînes : /api/** en JWT, reste en formLogin), JWT, données de démonstration
  api/          contrôleurs REST /api/** et /media/**
  service/      logique métier (candidatures, sujets, PV PDF, mails, Google)
  model/ repository/   entités JPA et accès aux données
src/test/       tests JUnit (H2 en mémoire)
frontend/       application React (MIGRATION_ANGULAR_REACT.md)
  src/public/            pages publiques, création de compte, connexion
  src/core/candidat/     layout/, 1-informations-personnelles/, 2-parcours/, 3-postuler/, 4-notifications/
  src/core/professeur/   layout/, 1-sujets/, 2-candidats/, 3-commissions/, 4-inscriptions/
  src/services/          appels HTTP (JWT, Google), src/mocks/ mode démo
docs/           API_EDOCTORAT.md (endpoints, architecture, procédure de test)
secrets.properties.example   modèle de configuration locale
```

## Prérequis

Java 21, Maven (ou `mvnw`), Node.js (≥ 20), MySQL **ou** PostgreSQL.

## Lancement

1. **Créer une base vide `edocorat_db`**
   - MySQL : `mysql -u root -p -e "CREATE DATABASE edocorat_db CHARACTER SET utf8mb4;"`
   - PostgreSQL : `psql -U postgres -c "CREATE DATABASE edocorat_db;"`
2. **Configuration locale** : copier `secrets.properties.example` en `secrets.properties` (ignoré par git) et le remplir
   (bloc MySQL **ou** bloc PostgreSQL ; secret JWT d'au moins 32 caractères ; Gmail du professeur de test).
3. **Backend** : `mvn spring-boot:run` (port 8080). Hibernate crée les tables ; les données de démonstration sont créées au premier démarrage.
4. **Frontend** : `cd frontend`, `npm install`, `npm run dev` → http://localhost:5173/home/infos

Tests : `mvn test` (H2 en mémoire) ; compatibilité PostgreSQL : `mvn test -Dspring.profiles.include=testpg` (H2 en mode PostgreSQL).

## Connexion Google des professeurs

Le client ID Google présent dans le projet (`edoc.google.client-id`, `frontend/.env.development`) est public. Chaque Gmail qui se
connecte doit être ajouté dans « Utilisateurs test » du projet Google Cloud correspondant. Sinon, créer son propre client OAuth
(origine JavaScript autorisée `http://localhost:5173`), remplacer `edoc.google.client-id` et `VITE_GOOGLE_CLIENT_ID`, et mettre son
Gmail dans `EDOC_DEMO_PROFESSOR_EMAIL` (`secrets.properties`). Aucun secret client Google n'est nécessaire.

## Comptes de démonstration

Créés au premier démarrage : le professeur de test (Gmail de `EDOC_DEMO_PROFESSOR_EMAIL`), `prof2.demo@demo.local`,
`candidat1@demo.local` et `candidat2@demo.local`. Les mots de passe des comptes candidats sont aléatoires et **affichés une seule fois
dans les logs** (« COMPTE DÉMO créé ») ; en cas de perte, utiliser « mot de passe oublié » (le lien est écrit dans `logs/mails.log`).

## Documentation

Voir [docs/API_EDOCTORAT.md](docs/API_EDOCTORAT.md) et [frontend/MIGRATION_ANGULAR_REACT.md](frontend/MIGRATION_ANGULAR_REACT.md).
