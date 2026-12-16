// Scolarité (src/app/core/scolarite/scolarite-routing.module.ts)
//   /scolarite -> redirection /scolarite/candidats
//   /scolarite/... : Container, IsDScolariteGuard (groupe directeur_scolarite) -> /home/connexion
//        candidats | ** (404 dans le conteneur)
import { Navigate, Route, Routes } from 'react-router-dom';
import Candidats from '../core/scolarite/components/candidats/Candidats';
import Container from '../core/scolarite/components/container/Container';
import PageNotFound from '../shared/components/page-not-found/PageNotFound';
import { IsDScolariteGuard } from './guards';
import ProtectedRoute from './ProtectedRoute';

export default function ScolariteSpace() {
  return (
    <Routes>
      <Route index element={<Navigate to="/scolarite/candidats" replace />} />
      <Route element={<ProtectedRoute guards={[IsDScolariteGuard]} />}>
        <Route element={<Container />}>
          <Route path="candidats" element={<Candidats />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Route>
    </Routes>
  );
}
