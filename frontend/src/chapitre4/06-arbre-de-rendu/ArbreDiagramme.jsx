// Chapitre 4 — « L’arbre de rendu » : schéma de l'arbre de l'application d'exemple.
// Chaque nœud est un composant ; chaque flèche va d'un parent vers un enfant.
// Le schéma est lui-même construit avec les notions du chapitre :
// props (noeud), liste avec map() + key, et affichage conditionnel (&&).

const arbre = {
  nom: 'App',
  racine: true,
  enfants: [
    { nom: 'FancyText' },
    {
      nom: 'InspirationGenerator',
      enfants: [
        { nom: 'FancyText' },
        { nom: 'Copyright' },
      ],
    },
  ],
};

function Noeud({ noeud }) {
  return (
    <li>
      <span className={noeud.racine ? 'noeud noeud-racine' : 'noeud'}>
        {noeud.nom}
      </span>
      {noeud.enfants && (
        <ul>
          {noeud.enfants.map((enfant, i) => (
            <Noeud key={enfant.nom + i} noeud={enfant} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function ArbreDiagramme() {
  return (
    <figure className="arbre">
      <ul className="arbre-racine">
        <Noeud noeud={arbre} />
      </ul>
      <figcaption>
        Arbre de rendu : App est le composant racine, rendu en premier par React.
      </figcaption>
    </figure>
  );
}
