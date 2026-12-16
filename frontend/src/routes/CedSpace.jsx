// Directeur de CED (src/app/core/directeur-ced/directeur.routing.module.ts)
//   /ced et /ced/... : PrincipaleCed, IsCEDGuard (canActivate + canActivateChild) -> /home/connexion
//   sujetced | candidatced | commissionced | resultatced ; /ced seul : page sans contenu (pas de redirection)
import { Route, Routes } from 'react-router-dom';
import DirecteurCedCandidat from '../core/directeur-ced/components/directeur-ced-candidat/DirecteurCedCandidat';
import DirecteurCedCommission from '../core/directeur-ced/components/directeur-ced-commission/DirecteurCedCommission';
import DirecteurCedResultat from '../core/directeur-ced/components/directeur-ced-resultat/DirecteurCedResultat';
import DirecteurCedSujet from '../core/directeur-ced/components/directeur-ced-sujet/DirecteurCedSujet';
import PrincipaleCed from '../core/directeur-ced/components/principale-ced/PrincipaleCed';
import PageNotFound from '../shared/components/page-not-found/PageNotFound';
import { IsCEDGuard } from './guards';
import ProtectedRoute from './ProtectedRoute';

export default function CedSpace() {
  return (
    <Routes>
      <Route element={<ProtectedRoute guards={[IsCEDGuard]} />}>
        <Route index element={<PrincipaleCed />} />
        <Route element={<PrincipaleCed />}>
          <Route path="sujetced" element={<DirecteurCedSujet />} />
          <Route path="candidatced" element={<DirecteurCedCandidat />} />
          <Route path="commissionced" element={<DirecteurCedCommission />} />
          <Route path="resultatced" element={<DirecteurCedResultat />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
