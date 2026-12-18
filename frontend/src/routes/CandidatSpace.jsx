// Espace candidat (src/app/core/candidat/candidat-routing.module.ts).
// Les routes de CandidatRoutingModule sont déclarées à la racine de l'application :
//   /profil                                (ProfilCandidat, sans guard)
//   /candidat                              -> redirection /candidat/info_personnels
//   /candidat/...                          (Container, IsCandidatGuard -> /home/candidat/login)
//        info_personnels | postuler | notifications | demande_inscription | sujets_choisies
//        parcours -> redirection parcours/baccalauréat ; parcours/<type de diplôme> (13 formulaires)
import { Navigate, Route, Routes } from 'react-router-dom';
import Bac from '../core/candidat/2-parcours/diplomes/Bac';
import Bts from '../core/candidat/2-parcours/diplomes/Bts';
import CIngenieur from '../core/candidat/2-parcours/diplomes/CIngenieur';
import Parcours from '../core/candidat/layout/Parcours';
import Container from '../core/candidat/layout/Container';
import DemandeInscription from '../core/candidat/4-notifications/DemandeInscription';
import Deug from '../core/candidat/2-parcours/diplomes/Deug';
import Deust from '../core/candidat/2-parcours/diplomes/Deust';
import DoctoratMedecine from '../core/candidat/2-parcours/diplomes/DoctoratMedecine';
import Dts from '../core/candidat/2-parcours/diplomes/Dts';
import Dut from '../core/candidat/2-parcours/diplomes/Dut';
import InfoPersonnels from '../core/candidat/1-informations-personnelles/InfoPersonnels';
import LicencePro from '../core/candidat/2-parcours/diplomes/LicencePro';
import Licence from '../core/candidat/2-parcours/diplomes/Licence';
import MasterPro from '../core/candidat/2-parcours/diplomes/MasterPro';
import MasterSt from '../core/candidat/2-parcours/diplomes/MasterSt';
import Master from '../core/candidat/2-parcours/diplomes/Master';
import Notifications from '../core/candidat/4-notifications/Notifications';
import Postuler from '../core/candidat/3-postuler/Postuler';
import Sujers from '../core/candidat/3-postuler/Sujets';
import DiplomeType from '../enums/DiplomeType';
import PageNotFound from '../shared/components/page-not-found/PageNotFound';
import { IsCandidatGuard } from './guards';
import ProtectedRoute from './ProtectedRoute';

export default function CandidatSpace() {
  return (
    <Routes>
      <Route index element={<Navigate to="/candidat/info_personnels" replace />} />
      <Route element={<ProtectedRoute guards={[IsCandidatGuard]} />}>
        <Route element={<Container />}>
          <Route path="info_personnels" element={<InfoPersonnels />} />
          <Route path="postuler" element={<Postuler />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="demande_inscription" element={<DemandeInscription />} />
          <Route path="sujets_choisies" element={<Sujers />} />
          <Route path="parcours" element={<Parcours />}>
            <Route index element={<Navigate to={DiplomeType.BAC} replace />} />
            <Route path={DiplomeType.BAC} element={<Bac />} />
            <Route path={DiplomeType.DUT} element={<Dut />} />
            <Route path={DiplomeType.CI} element={<CIngenieur />} />
            <Route path={DiplomeType.MASTER} element={<Master />} />
            <Route path={DiplomeType.MASTER_SPECIALISE} element={<MasterPro />} />
            <Route path={DiplomeType.MASTER_EN_SCIENCE_TECHNIQUE} element={<MasterSt />} />
            <Route path={DiplomeType.LICENCE} element={<Licence />} />
            <Route path={DiplomeType.LICENCE_PROFESSIONNELLE} element={<LicencePro />} />
            <Route path={DiplomeType.DOCTORATE_EN_MEDICINE} element={<DoctoratMedecine />} />
            <Route path={DiplomeType.BTS} element={<Bts />} />
            <Route path={DiplomeType.DTS} element={<Dts />} />
            <Route path={DiplomeType.DEUG} element={<Deug />} />
            <Route path={DiplomeType.DEUST} element={<Deust />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
