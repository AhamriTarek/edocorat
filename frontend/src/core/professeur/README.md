# Espace professeur — correspondance avec la spécification

| # | Exigence | Dossier | Fichiers | Endpoints de l'API |
|---|---|---|---|---|
| 1 | Sujets (+ PV par sujet) | `1-sujets/` | `ProfSujet.jsx` | `GET/POST /api/sujets/`, `GET/PUT/DELETE /api/sujets/{id}/`, `GET /api/sujets/{id}/pv/`, `GET /api/formation-doctorale/`, `GET /api/get-professeurs/` |
| 2 | Candidats (et profil candidat) | `2-candidats/` | `ProfCandidat.jsx` | `GET /api/get-professeur-candidats/`, `GET /api/get-candidat-profile/{id}` |
| 3 | Commissions : examiner, notifier, résultats | `3-commissions/` | `ProfCommission.jsx`, `ProfResultat.jsx` | `GET /api/participant/`, `GET /api/examiner/`, `PATCH /api/examiner/{id}/`, `POST /api/participant/{id}/notifier/` |
| 4 | Inscriptions | `4-inscriptions/` | `ProfInscrits.jsx` | `GET /api/inscrits/` |
| — | Structure de l'espace (menus, en-têtes) | `layout/` | `Container`, `HeaderProf`, `MainProf`, `Options` | `GET /api/get-user-info/` |

La **création de compte** est sans objet pour le professeur ; la **connexion OAuth2 Google** (`POST /api/verify-is-prof/`) est dans `src/public/` + `src/services/` (`googleAuth.js`, `authService.js`).
Détail des endpoints : `docs/API_EDOCTORAT.md`.
