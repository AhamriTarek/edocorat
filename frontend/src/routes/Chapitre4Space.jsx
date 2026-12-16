// Travail du chapitre 4 « L'UI dans REACT », conservé tel quel (fichiers de src/chapitre4/ et
// src/Exemples.jsx non modifiés) :
//   /chapitre4           -> application du cours « L'arbre de rendu »
//   /chapitre4/exemples  -> page qui présente les 6 exemples du chapitre
// Les styles du chapitre (index.css, App.css) sont limités à l'élément .chapitre4-racine.
import { Route, Routes } from 'react-router-dom';
import '../index.css';
import AppArbre from '../chapitre4/06-arbre-de-rendu/App.jsx';
import Exemples from '../Exemples.jsx';
import PageNotFound from '../shared/components/page-not-found/PageNotFound';

export default function Chapitre4Space() {
  return (
    <Routes>
      <Route
        index
        element={
          <div className="chapitre4-racine">
            <div className="appli-cours">
              <AppArbre />
            </div>
          </div>
        }
      />
      <Route
        path="exemples"
        element={
          <div className="chapitre4-racine">
            <Exemples />
          </div>
        }
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
