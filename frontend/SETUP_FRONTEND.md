# Mise en place du frontend React (Vite) — eDoctorat

Date : 2026-12-11 — Chapitre 4 « L'UI dans REACT » : création du projet et vérification (aucun
composant eDoctorat codé pour l'instant).

---

## 1. Installation de Node.js

| Outil | Version | Emplacement |
|-------|---------|-------------|
| node  | v26.15.0 | `D:\node.exe` |
| npm   | 11.21.3  | `D:\npm`, `D:\npm.cmd`, `D:\npm.ps1` → `D:\node_modules\npm` (11.21.3) |
| npx   | 11.21.3  | `D:\npx`, `D:\npx.cmd`, `D:\npx.ps1` |

- Dossier d'installation : **`D:\`** (racine du disque). Registre `HKLM\SOFTWARE\Node.js` :
  `InstallPath = D:\`, `Version = 26.15.0`.
- `node`, `npm` et `npx` viennent bien **du même dossier** (`D:\`) : installation cohérente.
  Les anciens scripts `npm`/`npx` de `D:\` ont été remplacés par ceux de la v26 (le npm embarqué
  est 11.21.3, identique à `npm -v`). Aucune ancienne version 24.x n'est encore utilisée.
- `npm config get prefix` (paquets globaux) : `C:\Users\hp\AppData\Roaming\npm` (normal).

### Doublons et entrées mortes dans le PATH (constat, rien n'a été modifié)

| Entrée | PATH machine | PATH utilisateur | Remarque |
|--------|:-----------:|:----------------:|----------|
| `D:\` | 1 | 2 | utile une seule fois (déjà dans le PATH machine) |
| `D:\node-v24.14.0-x64` | 0 | 2 | **le dossier n'existe plus** (entrée morte) |
| `C:\Users\hp\AppData\Roaming\npm` | 0 | 1 | normal (commandes npm globales) |

Ces doublons **ne gênent pas** le fonctionnement actuel.

**Recommandation (non appliquée, à faire toi-même si tu veux) :**
1. `Win + R` → `rundll32 sysdm.cpl,EditEnvironmentVariables`
2. Variables **utilisateur** → `Path` → Modifier → supprimer les 2 lignes `D:\node-v24.14.0-x64`
   et les 2 lignes `D:\` (`D:\` reste présent dans le PATH **système**). Garder
   `C:\Users\hp\AppData\Roaming\npm`.
3. OK, puis fermer et rouvrir VS Code ; vérifier avec `where.exe node` → `D:\node.exe`.

**Point d'attention lié à l'installation à la racine de `D:\` :** le dossier `D:\node_modules`
est « parent » de tous les dossiers du disque D:. Conséquence : dans un dossier **sans**
`package.json` (par exemple la racine `edocorat/`), npm considère que le projet est `D:\`
(`npm config list` affiche `npm local prefix = D:\`). Un `npm install <paquet>` lancé par erreur à
la racine d'edocorat écrirait donc dans `D:\node_modules` et `D:\package.json`.
→ **Toujours lancer les commandes npm dans `frontend/`.** À plus long terme, réinstaller Node
dans un dossier dédié (ex. `D:\nodejs\`, choix « Custom » dans l'installeur) éviterait ce piège.

---

## 2. Versions du projet (frontend/package.json)

| Paquet | Déclaré dans package.json | Installé |
|--------|---------------------------|----------|
| vite | `^8.4.0` | 8.4.2 |
| react | `^19.3.1` | 19.3.1 |
| react-dom | `^19.3.1` | 19.3.1 |
| @vitejs/plugin-react | `^6.3.0` | 6.3.1 |
| oxlint (linter) | `^1.94.0` | 1.97.0 |
| @types/react | `^19.3.0` | 19.3.3 |
| @types/react-dom | `^19.3.0` | 19.3.0 |

Projet généré avec **create-vite 9.4.0**, template **`react`** (JavaScript + JSX, aucun fichier
TypeScript). Les paquets `@types/*` sont livrés par le template JS : ils servent uniquement à
l'autocomplétion dans l'éditeur.

---

## 3. Solution TLS pour npm : **plan A** (`--use-system-ca`)

### Diagnostic
- L'antivirus **Avast** (« Web/Mail Shield ») intercepte le HTTPS. Certificat présenté pour
  `registry.npmjs.org` :
  `CN=npmjs.org` ← signé par **`CN=Avast Web/Mail Shield Root`**
  (empreinte `55BE99AD0629E84929C35A2F4FE23A46348AAAB9`, valide jusqu'en 2040).
- Ce certificat racine est bien dans le magasin Windows `Cert:\LocalMachine\Root`.
- Sans contournement et avec la vérification TLS active, `npm ping` échoue :
  ```
  npm error code UNABLE_TO_VERIFY_LEAF_SIGNATURE
  npm error request to https://registry.npmjs.org/-/ping failed, reason: unable to verify the first certificate
  ```

### Solution retenue : plan A (le plan B n'a pas été nécessaire)
Avec `NODE_OPTIONS=--use-system-ca`, Node utilise le magasin de certificats Windows :
```
npm notice PING https://registry.npmjs.org/
npm notice PONG 381ms
npm view vite version  →  8.4.2
```

### ⚠️ Constat important : `strict-ssl=false` dans ton `~/.npmrc`
Le fichier `C:\Users\hp\.npmrc` (daté du 2026-07-24, **non modifié**) contient :
```
strict-ssl=false
cache=D:\npm-cache
```
`strict-ssl=false` **désactive la vérification TLS de npm**. Avec ce réglage, `npm ping` répond
même sans aucune solution TLS, ce qui ne prouve rien. Pour toutes les commandes npm de cette mise
en place, la vérification a été **forcée** pour la session avec la variable
`npm_config_strict_ssl=true` (une variable d'environnement passe avant `.npmrc`). Le plan A a donc
été validé avec TLS réellement vérifié.

Autre détail : l'environnement de l'extension Claude Code contenait
`NODE_EXTRA_CA_CERTS=C:\ProgramData\Avast Software\Avast\wscert.pem` (pas défini dans tes
variables Windows). Je l'ai retiré pendant les tests pour valider le plan A seul, comme il se
passera dans ton propre terminal.

### Refaire la solution seul (session courante uniquement)
PowerShell :
```powershell
$env:NODE_OPTIONS = "--use-system-ca"
$env:npm_config_strict_ssl = "true"   # facultatif : force la vérification TLS malgré ~/.npmrc
npm ping                              # doit afficher PONG
```
cmd :
```bat
set NODE_OPTIONS=--use-system-ca
set npm_config_strict_ssl=true
npm ping
```
Nécessaire seulement pour les commandes qui téléchargent (`npm install`, `npm create`,
`npm view`…). `npm run dev` et `npm run build` n'en ont pas besoin.

### Rendre la solution permanente (proposition, **non appliquée**)
1. Créer la variable d'environnement **utilisateur** `NODE_OPTIONS` :
   ```powershell
   [Environment]::SetEnvironmentVariable("NODE_OPTIONS", "--use-system-ca", "User")
   ```
   (ou via `rundll32 sysdm.cpl,EditEnvironmentVariables` → Variables utilisateur → Nouvelle).
2. Réactiver la vérification TLS de npm (retire `strict-ssl=false` de `~/.npmrc` ; la valeur par
   défaut est `true`) :
   ```powershell
   npm config delete strict-ssl
   ```
3. Fermer et rouvrir VS Code, puis vérifier : `npm config get strict-ssl` → `true` et
   `npm ping` → `PONG`.

Pour annuler l'étape 1 :
`[Environment]::SetEnvironmentVariable("NODE_OPTIONS", $null, "User")`.

---

## 4. Arborescence de frontend/ (sans node_modules/ ni dist/)

```
frontend/
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── SETUP_FRONTEND.md
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    ├── components/      ← .gitkeep (composants réutilisables : Navbar, Card, SujetCard…)
    ├── data/            ← .gitkeep (données de test, comme data.js du cours)
    ├── pages/           ← .gitkeep (pages de l'application)
    └── utils/           ← .gitkeep (fonctions utilitaires, comme utils.js du cours)
```

`frontend/.gitignore` (généré par Vite) contient bien `node_modules` et `dist`.

---

## 5. Fichiers de configuration

### frontend/package.json
```json
{
  "name": "frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.3.0",
    "oxlint": "^1.94.0",
    "vite": "^8.4.0"
  }
}
```

### frontend/vite.config.js
Seule la ligne `server` a été ajoutée à la configuration générée :
```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
})
```
`strictPort: true` : si le port 5173 est occupé, Vite s'arrête avec une erreur au lieu de
prendre un autre port. Le proxy vers le backend (8080) sera ajouté plus tard.

---

## 6. Résultats des vérifications (étape 8)

| Vérification | Résultat |
|--------------|----------|
| `npm install` | ✅ 25 paquets ajoutés (26 audités) en 11 s, **0 vulnérabilité** |
| `npm run build` | ✅ vite v8.4.2, 20 modules, *built in 546ms* ; `dist/` créé (`index.html` 0,45 kB, JS 221,91 kB / gzip 69,15 kB, CSS 4,10 kB) |
| `npm run dev` | ✅ `VITE v8.4.2 ready in 1043 ms` → `Local: http://localhost:5173/` |
| HTTP | ✅ **200 OK**, `Content-Type: text/html` |
| `<div id="root">` | ✅ présent dans la page servie |
| Navigateur (Edge headless) | ✅ voir ci-dessous |
| Arrêt du serveur | ✅ `taskkill /PID 21924 /T /F` → 4 processus arrêtés, **port 5173 libre** |
| Backend `mvn -q compile` | ✅ code retour 0 en 13 s → **BUILD SUCCESS** |

### Test navigateur
Outil : `playwright-core` 1.66.0 avec `channel: 'msedge'` (Edge **158.0.4370.61** déjà installé,
aucun navigateur téléchargé). Outillage dans `D:\Temp\edocorat-pw-check\`, hors du projet.

```
HTTP              : 200
document.title    : frontend
#root enfants     : 5 (React a rendu)
h1                : Get started
Logos             : 1 React, 1 Vite
Bouton avant clic : Count is 0
Bouton après clic : Count is 1
Erreurs console   : aucune
RESULTAT : OK
```

**Différence avec le cours :** le template de create-vite **9.4.0** a changé. La page n'affiche
plus « Vite + React » ni « count is » : elle affiche le titre **« Get started »** et un bouton
**« Count is N »** (avec une majuscule). Le `<title>` de l'onglet est « frontend ».
- « Vite + React » : **NON VÉRIFIÉ**, car ce texte n'existe pas dans cette version du template.
  À la place, j'ai vérifié que React rend bien le titre « Get started » et les logos React et Vite.
- Compteur : ✅ vérifié, « Count is 0 » → clic → « Count is 1 ».

### Processus lancés et arrêtés
```
21924 cmd.exe   /c npm run dev
  6116 node.exe  npm-cli.js run dev
    20852 cmd.exe  /d /s /c vite
      9340 node.exe  vite  (écoutait sur le port 5173)
```

---

## 7. Commandes pour toi

```powershell
# Lancer le frontend
cd frontend
npm run dev            # → http://localhost:5173
# Arrêter : Ctrl + C

# Avant une commande qui télécharge (npm install, npm create…) si le plan A n'est pas permanent :
$env:NODE_OPTIONS = "--use-system-ca"

# Lancer le backend (dans un autre terminal, à la racine edocorat)
mvn spring-boot:run    # → http://localhost:8080
```
Rappel : lancer les commandes npm **dans `frontend/`** (voir la section 1).

---

## 8. Fichiers créés ou modifiés hors de frontend/

**Dans le projet :**
- `.gitignore` (racine) : seulement **2 lignes ajoutées à la fin**, rien d'autre de modifié :
  ```
  frontend/node_modules/
  frontend/dist/
  ```
- `target/` : régénéré par `mvn -q compile` (26 fichiers de compilation, déjà ignoré par Git).

Constaté mais **pas modifié par moi** : 4 fichiers de `.github/modernize/` (`.runtime/agent-hooks/…`
et `java-upgrade/hooks/scripts/recordToolUse.*`) ont une date de modification de 09:13, avant la
première commande de cette mise en place (09:16). Ils ont été écrits par une extension VS Code au
redémarrage de l'éditeur.

**Hors du projet :**
- `D:\Temp\edocorat-pw-check\` : outillage du test navigateur (`playwright-core`). Supprimable :
  `Remove-Item -Recurse -Force "$env:TEMP\edocorat-pw-check"`.
- `D:\Temp\claude\s\932335203715\scratchpad\` : script du test (`check-edge.cjs`), journaux du
  serveur de dev, capture `vite-react.png`.
- `D:\npm-cache\` : cache npm (create-vite 9.4.0 et paquets téléchargés), fonctionnement normal.

**Non modifiés :** `~/.npmrc`, les variables d'environnement Windows (PATH, NODE_OPTIONS),
l'installation de Node dans `D:\`, et tous les fichiers du backend (`src/`, `pom.xml`, `.mvn/`,
`model/`, `compte-rendu/`, fichiers `.md` existants).
