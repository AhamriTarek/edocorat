// Page /exemples : présente tous les exemples du chapitre 4 « L'UI dans REACT ».
// Elle applique elle-même les notions du chapitre :
//   - composants dans des fichiers séparés (import / export) ;
//   - props et children (composant Exemple) ;
//   - liste affichée avec map() et une key (tableau exemples).

import './App.css';
import GalleryPremier from './chapitre4/01-premier-composant/Gallery';
import GalleryImport from './chapitre4/02-importer-exporter/Gallery';
import ProfileProps from './chapitre4/03-props/Profile';
import PackingList from './chapitre4/04-affichage-conditionnel/PackingList';
import List from './chapitre4/05-listes/List';
import AppArbre from './chapitre4/06-arbre-de-rendu/App';
import ArbreDiagramme from './chapitre4/06-arbre-de-rendu/ArbreDiagramme';

// Exemple 6 : l'application d'exemple, puis le schéma de son arbre de rendu.
function ExempleArbre() {
  return (
    <>
      <AppArbre />
      <ArbreDiagramme />
    </>
  );
}

const exemples = [
  {
    id: 'premier-composant',
    titre: 'Votre premier composant',
    notion: 'Un composant est une fonction JavaScript qui renvoie du JSX. Gallery affiche trois fois le composant Profile.',
    fichiers: ['01-premier-composant/Gallery.jsx'],
    Composant: GalleryPremier,
  },
  {
    id: 'importer-exporter',
    titre: 'Importer et exporter des composants',
    notion: 'Profile est exporté (export default) dans son propre fichier, puis importé (import) dans Gallery.',
    fichiers: ['02-importer-exporter/Profile.jsx', '02-importer-exporter/Gallery.jsx'],
    Composant: GalleryImport,
  },
  {
    id: 'props',
    titre: 'Passer des props à un composant',
    notion: 'Profile passe les props person et size à Avatar, et du JSX (children) à Card.',
    fichiers: ['03-props/Profile.jsx', '03-props/utils.js'],
    Composant: ProfileProps,
  },
  {
    id: 'affichage-conditionnel',
    titre: 'Affichage conditionnel',
    notion: "L'opérateur && n'affiche la coche ✅ que si isPacked vaut true.",
    fichiers: ['04-affichage-conditionnel/PackingList.jsx'],
    Composant: PackingList,
  },
  {
    id: 'listes',
    titre: 'Afficher des listes',
    notion: 'map() transforme le tableau people en éléments <li>, chacun avec key={person.id}.',
    fichiers: ['05-listes/List.jsx', '05-listes/data.js', '05-listes/utils.js'],
    Composant: List,
  },
  {
    id: 'arbre-de-rendu',
    titre: 'L’arbre de rendu',
    notion: 'App est la racine ; FancyText, InspirationGenerator et Copyright sont ses descendants.',
    fichiers: [
      '06-arbre-de-rendu/App.jsx',
      '06-arbre-de-rendu/FancyText.jsx',
      '06-arbre-de-rendu/InspirationGenerator.jsx',
      '06-arbre-de-rendu/Copyright.jsx',
      '06-arbre-de-rendu/quotes.js',
      '06-arbre-de-rendu/ArbreDiagramme.jsx',
    ],
    Composant: ExempleArbre,
  },
];

function Exemple({ id, numero, titre, notion, fichiers, children }) {
  return (
    <section className="exemple" id={id}>
      <header className="exemple-entete">
        <span className="exemple-numero">{numero}</span>
        <div>
          <h2>{titre}</h2>
          <p className="exemple-notion">{notion}</p>
        </div>
      </header>
      <div className="exemple-rendu">{children}</div>
      <footer className="exemple-fichiers">
        {fichiers.map(fichier => (
          <code key={fichier}>src/chapitre4/{fichier}</code>
        ))}
      </footer>
    </section>
  );
}

export default function Exemples() {
  return (
    <div className="page">
      <header className="bandeau">
        <p className="bandeau-sur">eDoctorat · Technologie Backend</p>
        <h1>Chapitre 4 — L’UI dans React</h1>
        <p>Tous les exemples du cours, chacun dans ses propres fichiers.</p>
        <nav className="sommaire">
          {exemples.map((exemple, i) => (
            <a key={exemple.id} href={'#' + exemple.id}>
              {i + 1}. {exemple.titre}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {exemples.map(({ id, titre, notion, fichiers, Composant }, i) => (
          <Exemple
            key={id}
            id={id}
            numero={i + 1}
            titre={titre}
            notion={notion}
            fichiers={fichiers}
          >
            <Composant />
          </Exemple>
        ))}
      </main>

      <footer className="pied">
        EST Fès — Filière Génie Logiciel · Module Architecture Front-end et Back-end
      </footer>
    </div>
  );
}
