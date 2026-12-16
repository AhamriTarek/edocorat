// Chapitre 4 — « Passer des props à un composant »
// Fonction utilitaire : construit l'URL d'une image à partir d'une personne.

export function getImageUrl(person, size = 's') {
  return (
    'https://i.imgur.com/' +
    person.imageId +
    size +
    '.jpg'
  );
}
