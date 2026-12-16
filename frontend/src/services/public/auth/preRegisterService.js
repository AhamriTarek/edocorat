// Port de src/app/public/services/auth/pre-register.service.ts (PreRegisterService)
import { API_URL } from '../../../config/env';
import { clearCredentials } from '../../authService';
import { http } from '../../http';

/** POST api/confirm-email/ { email, nom, prenom, origin } (efface d'abord les identifiants) */
export function makeConfirmationEmailRequest(email, nom, prenom) {
  clearCredentials();
  return http.post(`${API_URL}/api/confirm-email/`, {
    email,
    nom,
    prenom,
    origin: `${window.origin}/home/candidat/register`,
  });
}

const preRegisterService = { makeConfirmationEmailRequest };
export default preRegisterService;
