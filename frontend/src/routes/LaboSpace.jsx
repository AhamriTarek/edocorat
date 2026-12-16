// Directeur de laboratoire (src/app/core/directeur-labo/labo-routing.module.ts)
//   /labo -> redirection /labo/sujets ; /labo/... : MainLabo, IsDPoleGuard (groupe directeur_pole) -> /home/connexion
//   sujets | commissions | resultats | candidats | preselection
import { Navigate, Route, Routes } from 'react-router-dom';
import Candidats from '../core/directeur-labo/components/candidats/Candidats';
import Commissions from '../core/directeur-labo/components/commissions/Commissions';
import MainLabo from '../core/directeur-labo/components/main-labo/MainLabo';
import Preselection from '../core/directeur-labo/components/preselection/Preselection';
import Resultats from '../core/directeur-labo/components/resultats/Resultats';
import Sujets from '../core/directeur-labo/components/sujets/Sujets';
import PageNotFound from '../shared/components/page-not-found/PageNotFound';
import { IsDPoleGuard } from './guards';
import ProtectedRoute from './ProtectedRoute';

export default function LaboSpace() {
  return (
    <Routes>
      <Route index element={<Navigate to="/labo/sujets" replace />} />
      <Route element={<ProtectedRoute guards={[IsDPoleGuard]} />}>
        <Route element={<MainLabo />}>
          <Route path="sujets" element={<Sujets />} />
          <Route path="commissions" element={<Commissions />} />
          <Route path="resultats" element={<Resultats />} />
          <Route path="candidats" element={<Candidats />} />
          <Route path="preselection" element={<Preselection />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
