// Espace professeur (src/app/core/professeur/professeur.routing.module.ts)
//   /professeur                      -> redirection /professeur/sujetprof
//   /professeur/...                  (Container, IsProfessorGuard -> /home/connexion)
//        sujetprof | candidatprof | commissionprof | resultatprof | inscritsprof | ** (404)
import { Navigate, Route, Routes } from 'react-router-dom';
import Container from '../core/professeur/layout/Container';
import ProfCandidat from '../core/professeur/2-candidats/ProfCandidat';
import ProfCommission from '../core/professeur/3-commissions/ProfCommission';
import ProfInscrits from '../core/professeur/4-inscriptions/ProfInscrits';
import ProfResultat from '../core/professeur/3-commissions/ProfResultat';
import ProfSujet from '../core/professeur/1-sujets/ProfSujet';
import PageNotFound from '../shared/components/page-not-found/PageNotFound';
import { IsProfessorGuard } from './guards';
import ProtectedRoute from './ProtectedRoute';

export default function ProfesseurSpace() {
  return (
    <Routes>
      <Route index element={<Navigate to="/professeur/sujetprof" replace />} />
      <Route element={<ProtectedRoute guards={[IsProfessorGuard]} />}>
        <Route element={<Container />}>
          <Route path="sujetprof" element={<ProfSujet />} />
          <Route path="candidatprof" element={<ProfCandidat />} />
          <Route path="commissionprof" element={<ProfCommission />} />
          <Route path="resultatprof" element={<ProfResultat />} />
          <Route path="inscritsprof" element={<ProfInscrits />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Route>
    </Routes>
  );
}
