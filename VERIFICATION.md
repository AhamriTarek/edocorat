# Vérification initiale

## Phase 1 — Audit avant correction

| Item | Expected | Found in code | OK / To fix |
|---|---|---|---|
| Maven groupId | `com.example` | `com.edocorat` dans `pom.xml` | To fix |
| Spring Boot | Version réelle du `pom.xml` | `4.0.0` | OK |
| Java | Version réelle du `pom.xml` | `25` | OK |
| PostgreSQL | Driver PostgreSQL et connexion conservée | Driver présent, URL `edocorat_db` | OK |
| Naming JPA | `PhysicalNamingStrategyStandardImpl` | Absente | To fix |
| Entités autorisées | Seulement les tables nécessaires | 23 anciennes entités, dont tables hors périmètre | To fix |
| Noms des tables | Noms exacts du schéma officiel | Modèles précédents partiellement alignés sur d’anciens noms | To fix |
| Candidat | `candidat_candidat` avec contraintes et relations | Modèle incomplet et relations vers des entités hors périmètre | To fix |
| Candidature | `candidat_postuler`, unique `(candidat_id, sujet_id)` | Aucun repository/service/controller actuel | To fix |
| Sujet | `professeur_sujet` et relations vers professeur/formation | Modèle présent mais sans couche applicative | To fix |
| Professeur | `professeur_professeur`, utilisateur lié par `user_id` | Modèle présent mais sans couche applicative | To fix |
| Calendrier | Date de fermeture depuis `directeur_pole_calendrier` | Modèle présent mais non utilisé | To fix |
| DTO | Corps Candidat avec `paysId` et `userId` | Absent | To fix |
| Repositories | Accès aux données requis | Absents | To fix |
| Services | Règles métier et transactions | Absents | To fix |
| Controllers | Endpoints limités au périmètre | Absents | To fix |
| Exceptions | Réponse JSON globale | Absente | To fix |
| DataLoader | Données de démonstration conditionnelles | Absent | To fix |
| Postman | Collection v2.1 et tests numérotés | Absente | To fix |

## Versions réellement utilisées

Le `pom.xml` actuellement présent utilise Spring Boot `4.0.0` et Java `25`. Son
`groupId` est `com.edocorat`, et non `com.example`. Le package source actuel est
également `com.edocorat.edocorat`. La migration conserve ces coordonnées de projet
pour éviter une modification inutile de l'identité Maven.

## Diagnostic du crash de `Sujet`

Le crash `Could not instantiate entity '...Sujet' due to: null` est généralement
causé par une construction Lombok incomplète : une collection initialisée seulement
dans un builder, l'absence de constructeur sans argument utilisable par JPA, ou une
initialisation de champ qui dépend d'une valeur absente. La correction consiste à
fournir un constructeur sans argument JPA, initialiser les collections au niveau du
champ et éviter d'exposer des associations bidirectionnelles directement dans le
JSON. La nouvelle entité `Sujet` appliquera ces règles.

## Conclusion

La phase 1 a confirmé que le projet ne possédait que la modélisation partielle.

## Périmètre retenu

Le projet contient uniquement :

- la modélisation JPA des tables nécessaires ;
- les DTOs de transport ;
- le script SQL [db-setup.sql](./db-setup.sql).

Aucun controller, service, repository, gestionnaire d'exception, chargeur de données
ou collection Postman n'est implémenté, conformément à la demande.
