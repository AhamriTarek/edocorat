// Chapitre 4 — « Importer et exporter des composants »
// Fichier Gallery : il importe le composant Profile depuis un autre fichier.
// Adaptation Vite : le cours écrit './Profile.js', mais Vite n'accepte le JSX que dans
// les fichiers .jsx. Le fichier s'appelle donc Profile.jsx et on l'importe sans extension.

import Profile from './Profile';

export default function Gallery() {
  return (
    <section>
      <h1>Scientifiques de renom</h1>
      <Profile />
      <Profile />
      <Profile />
    </section>
  );
}
