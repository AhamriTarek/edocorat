# Espace candidat — correspondance avec la spécification

| # | Exigence | Dossier | Fichiers | Endpoints de l'API |
|---|---|---|---|---|
| 1 | Informations personnelles, CV, photo | `1-informations-personnelles/` | `InfoPersonnels.jsx/.css`, `ProfilCandidat.jsx/.css` | `GET/PUT /api/candidat-info/` (multipart : `pathPhoto`, `pathCv`) |
| 2 | Parcours : bac et tous les diplômes | `2-parcours/` (+ `diplomes/`) | `CandidatParcours.jsx`, `useDiplomeForm.js`, `diplomes/` : `Bac`, `Deug`, `Deust`, `Dut`, `Dts`, `Bts`, `Licence`, `LicencePro`, `Master`, `MasterSt`, `MasterPro`, `CIngenieur`, `DoctoratMedecine` | `GET/POST /api/candidat-parcours/`, `PATCH/DELETE /api/candidat-parcours/{id}/` |
| 3 | Postuler (3 sujets maximum) | `3-postuler/` | `Sujets.jsx/.css` (sujets choisis), `ChoisirSujets.jsx`, `Postuler.jsx/.css` | `GET /api/get-published-subjects/`, `GET/POST /api/candidat-postules/`, `DELETE /api/candidat-postules/{id}`, `PATCH /api/candidat-postules/{id}/` |
| 4 | Notifications (entretiens, résultats) | `4-notifications/` | `Notifications.jsx`, `DemandeInscription.jsx/.css` (inscription après résultat + PDF) | `GET /api/get-candidat-notifications/`, `POST /api/add-inscription/{sujetId}/` |
| — | Structure de l'espace (menus, en-têtes) | `layout/` | `Candidat`, `Container`, `CandidatMain`, `HeaderItem`, `Parcours`, `SideCompte` | `GET /api/get-user-info/` |

La **création de compte** (pré-inscription, inscription) est dans `src/public/` et la **connexion** (mot de passe) dans `src/public/` + `src/services/`.
Détail des endpoints : `docs/API_EDOCTORAT.md`.
