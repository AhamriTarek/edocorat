// Port de src/app/core/candidat/services/countries.service.ts (CountriesService)
// (API publique externe, comme dans l'Angular ; en mode démo la réponse vient de src/mocks/).
import { http } from '../http';

const _url = 'https://countriesnow.space/api/v0.1/countries'; // this url need a review

/** GET https://countriesnow.space/api/v0.1/countries -> { error, msg, data: [{ country, cities, ... }] } */
export function getCountries() {
  return http.get(_url);
}

/** Non fonctionnel dans l'Angular (appel d'une méthode inexistante sur un Observable). */
export function getCity() {
  return http.get(_url);
}

export const COUNTRIES_URL = _url;
const countriesService = { getCountries, getCity };
export default countriesService;
