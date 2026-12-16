// Espace public (src/app/public/public-routing.module.ts), monté sur /home/*.
//   /home                      -> redirection /home/infos
//   /home/infos                -> ContainerComponent > MainComponent
//   /home/description          -> ContainerComponent > DetailsComponent
//   /home/connexion            -> ContainerComponent > ConnexionComponent
//   /home/candidat/...         -> ContainerComponent > CandidatAuthComponent > login, pre-register, register, recover_password, perform-reset
//   /home/scolarite/login      -> ContainerComponent > ScolariteAuthComponent > ScolariteLoginComponent
//   autre chemin               -> PageNotFoundComponent (route ** de l'application)
import { Navigate, Route, Routes } from 'react-router-dom';
import CandidatAuth from '../public/components/auth/candidat-auth/CandidatAuth';
import CandidatLogin from '../public/components/auth/candidat-login/CandidatLogin';
import CandidatPreRegister from '../public/components/auth/candidat-pre-register/CandidatPreRegister';
import CandidatRecovery from '../public/components/auth/candidat-recovery/CandidatRecovery';
import CandidatRegister from '../public/components/auth/candidat-register/CandidatRegister';
import ResetPassword from '../public/components/auth/reset-password/ResetPassword';
import ScolariteAuth from '../public/components/auth/scolarite-auth/ScolariteAuth';
import ScolariteLogin from '../public/components/auth/scolarite-login/ScolariteLogin';
import Connexion from '../public/components/connexion/Connexion';
import Container from '../public/components/container/Container';
import Details from '../public/components/details/Details';
import Main from '../public/components/main/Main';
import PageNotFound from '../shared/components/page-not-found/PageNotFound';

export default function PublicSpace() {
  return (
    <Routes>
      <Route index element={<Navigate to="/home/infos" replace />} />
      <Route element={<Container />}>
        <Route path="infos" element={<Main />} />
        <Route path="description" element={<Details />} />
        <Route path="connexion" element={<Connexion />} />
        <Route path="candidat" element={<CandidatAuth />}>
          <Route path="login" element={<CandidatLogin />} />
          <Route path="pre-register" element={<CandidatPreRegister />} />
          <Route path="register" element={<CandidatRegister />} />
          <Route path="recover_password" element={<CandidatRecovery />} />
          <Route path="perform-reset" element={<ResetPassword />} />
        </Route>
        <Route path="scolarite" element={<ScolariteAuth />}>
          <Route path="login" element={<ScolariteLogin />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
