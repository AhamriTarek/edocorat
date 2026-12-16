// Espace professeur (src/app/core/professeur/professeur.routing.module.ts)
//   /professeur                      -> redirection /professeur/sujetprof
//   /professeur/...                  (Container, IsProfessorGuard -> /home/connexion)
//        sujetprof | candidatprof | commissionprof | resultatprof | inscritsprof | ** (404)
import { Navigate, Route, Routes } from 'react-router-dom';
import Container from '../core/professeur/components/container/Container';
import ProfCandidat from '../core/professeur/components/prof-candidat/ProfCandidat';
import ProfCommission from '../core/professeur/components/prof-commission/ProfCommission';
import ProfInscrits from '../core/professeur/components/prof-inscrits/ProfInscrits';
import ProfResultat from '../core/professeur/components/prof-resultat/ProfResultat';
import ProfSujet from '../core/professeur/components/prof-sujet/ProfSujet';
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
