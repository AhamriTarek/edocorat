// Equivalent de AppComponent + AppRoutingModule (routes effectives de l'application Angular).
// Dans l'Angular, CoreModule importe tous les modules métier : leurs routes « forChild » passent
// avant celles d'app-routing.module.ts. Ce sont donc elles qui sont reproduites ici.
//   ''           -> redirection /home/infos
//   /home/*      -> espace public           (src/routes/PublicSpace.jsx)
//   /candidat/*  -> espace candidat          (src/routes/CandidatSpace.jsx) ; /profil : ProfilCandidat (sans guard)
//   /professeur/* -> espace professeur       (src/routes/ProfesseurSpace.jsx)
//   /labo/* /pole/* /ced/* -> directeurs de labo, de pôle, de CED (src/routes/LaboSpace|PoleSpace|CedSpace.jsx)
//   /scolarite/* -> scolarité                (src/routes/ScolariteSpace.jsx)
//   /chapitre4/* -> travail du chapitre 4    (src/routes/Chapitre4Space.jsx)
//   **           -> PageNotFoundComponent
// Chaque espace est chargé à la demande (React.lazy + Suspense), comme loadChildren.
import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import DemoBanner from './mocks/DemoBanner';
import { setNavigator } from './services/navigation';
import PageNotFound from './shared/components/page-not-found/PageNotFound';

const PublicSpace = lazy(() => import('./routes/PublicSpace'));
const CandidatSpace = lazy(() => import('./routes/CandidatSpace'));
const ProfilCandidat = lazy(() => import('./core/candidat/1-informations-personnelles/ProfilCandidat'));
const ProfesseurSpace = lazy(() => import('./routes/ProfesseurSpace'));
const LaboSpace = lazy(() => import('./routes/LaboSpace'));
const PoleSpace = lazy(() => import('./routes/PoleSpace'));
const CedSpace = lazy(() => import('./routes/CedSpace'));
const ScolariteSpace = lazy(() => import('./routes/ScolariteSpace'));
const Chapitre4Space = lazy(() => import('./routes/Chapitre4Space'));

/** Rend Router.navigateByUrl() disponible pour les services et les guards. */
function NavigationBridge() {
  setNavigator(useNavigate());
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <NavigationBridge />
      <router-outlet></router-outlet>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Navigate to="/home/infos" replace />} />
          <Route path="/home/*" element={<PublicSpace />} />
          <Route path="/candidat/*" element={<CandidatSpace />} />
          <Route path="/profil" element={<ProfilCandidat />} />
          <Route path="/professeur/*" element={<ProfesseurSpace />} />
          <Route path="/labo/*" element={<LaboSpace />} />
          <Route path="/pole/*" element={<PoleSpace />} />
          <Route path="/ced/*" element={<CedSpace />} />
          <Route path="/scolarite/*" element={<ScolariteSpace />} />
          <Route path="/chapitre4/*" element={<Chapitre4Space />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
      <DemoBanner />
    </BrowserRouter>
  );
}
