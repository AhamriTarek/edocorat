// Port de src/app/core/professeur/services/candidat-prof.service.ts (CandidastProfService)
import { API_URL } from '../../config/env';
import { http } from '../http';

/** GET api/get-professeur-candidats/[?limit=50&offset=N] -> Result<Postuler> */
export function getCandidats(offset = undefined) {
  let url = `${API_URL}/api/get-professeur-candidats/`;
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return http.get(url);
}

const candidatProfService = { getCandidats };
export default candidatProfService;
