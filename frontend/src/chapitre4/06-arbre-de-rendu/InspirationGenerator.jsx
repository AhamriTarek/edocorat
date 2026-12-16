// Chapitre 4 — « L’arbre de rendu » (fichier InspirationGenerator du cours)
// useState garde l'index de la citation affichée ; le bouton passe à la suivante.

import * as React from 'react';
import quotes from './quotes';
import FancyText from './FancyText';

export default function InspirationGenerator({children}) {
  const [index, setIndex] = React.useState(0);
  const quote = quotes[index];
  const next = () => setIndex((index + 1) % quotes.length);

  return (
    <>
      <p>Voici de quoi vous inspirer :</p>
      <FancyText text={quote} />
      <button onClick={next}>Inspire-moi encore</button>
      {children}
    </>
  );
}
