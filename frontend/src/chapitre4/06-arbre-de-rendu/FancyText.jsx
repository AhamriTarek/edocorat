// Chapitre 4 — « L’arbre de rendu » (fichier FancyText du cours)
// Affichage conditionnel avec l'opérateur ternaire ? :

export default function FancyText({title, text}) {
  return title
    ? <h1 className='fancy title'>{text}</h1>
    : <h3 className='fancy cursive'>{text}</h3>
}
