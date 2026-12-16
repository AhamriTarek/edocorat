// Chapitre 4 — « L’arbre de rendu » (fichier App du cours)
// App est le composant racine de cet exemple. Arbre de rendu :
//   App
//   ├── FancyText (title)
//   └── InspirationGenerator
//       ├── FancyText
//       └── Copyright (passé comme children)

import FancyText from './FancyText';
import InspirationGenerator from './InspirationGenerator';
import Copyright from './Copyright';

export default function App() {
  return (
    <>
      <FancyText title text="Une appli pour être inspiré·e" />
      <InspirationGenerator>
        <Copyright year={2004} />
      </InspirationGenerator>
    </>
  );
}
