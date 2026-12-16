// Port de src/app/public/services/http.service.ts (HttpService)
import { API_URL } from '../../config/env';
import { http } from '../http';

/** GET api/formation-doctorale/ -> Result<FormationDoctorale> */
export function getForms() {
  return http.get(`${API_URL}/api/formation-doctorale/`);
}

/** GET api/get_labo_candidat/ -> Result<Laboratoire> */
export function getLabos() {
  return http.get(`${API_URL}/api/get_labo_candidat/`);
}

/** GET calendrierDoctorant/ (non utilisé par les composants) */
export function getCalendrierDoctorant() {
  return http.get(`${API_URL}/calendrierDoctorant/`);
}

/** GET calendrierProfesseur/ (non utilisé par les composants) */
export function getCalendrierProfesseur() {
  return http.get(`${API_URL}/calendrierProfesseur/`);
}

const httpService = { getForms, getLabos, getCalendrierDoctorant, getCalendrierProfesseur };
export default httpService;
