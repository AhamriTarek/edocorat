// Directeur de pôle (src/app/core/directeur-pole/pole-routing.module.ts)
//   /pole -> redirection /pole/sujets ; /pole/... : DirecteurMain, IsDPoleGuard -> /home/connexion
//   sujets | commission | communiquer | candidat | calendrier | inscription
import { Navigate, Route, Routes } from 'react-router-dom';
import DirecteurMain from '../core/directeur-pole/components/directeur-main/DirecteurMain';
import PoleCalendrier from '../core/directeur-pole/components/pole-calendrier/PoleCalendrier';
import PoleCandidat from '../core/directeur-pole/components/pole-candidat/PoleCandidat';
import PoleCommission from '../core/directeur-pole/components/pole-commission/PoleCommission';
import PoleCommuniquer from '../core/directeur-pole/components/pole-communiquer/PoleCommuniquer';
import PoleInscription from '../core/directeur-pole/components/pole-inscription/PoleInscription';
import PoleSujet from '../core/directeur-pole/components/pole-sujet/PoleSujet';
import PageNotFound from '../shared/components/page-not-found/PageNotFound';
import { IsDPoleGuard } from './guards';
import ProtectedRoute from './ProtectedRoute';

export default function PoleSpace() {
  return (
    <Routes>
      <Route index element={<Navigate to="/pole/sujets" replace />} />
      <Route element={<ProtectedRoute guards={[IsDPoleGuard]} />}>
        <Route element={<DirecteurMain />}>
          <Route path="sujets" element={<PoleSujet />} />
          <Route path="commission" element={<PoleCommission />} />
          <Route path="communiquer" element={<PoleCommuniquer />} />
          <Route path="candidat" element={<PoleCandidat />} />
          <Route path="calendrier" element={<PoleCalendrier />} />
          <Route path="inscription" element={<PoleInscription />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
