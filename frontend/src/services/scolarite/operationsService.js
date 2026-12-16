// Port de src/app/core/scolarite/services/operations.service.ts (OperationsService)
import { API_URL } from '../../config/env';
import { http } from '../http';

/** GET api/scolarite/[?limit=50&offset=N] -> Result<Postuler> */
export function fetchScolariteCandidats(offset = undefined) {
  let url = `${API_URL}/api/scolarite/`;
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return http.get(url);
}

/** PATCH api/scolarite/{id}/ { remarque, valider } */
export function updateValider(valider, id) {
  return http.patch(`${API_URL}/api/scolarite/${id}/`, valider);
}

const operationsService = { fetchScolariteCandidats, updateValider };
export default operationsService;
