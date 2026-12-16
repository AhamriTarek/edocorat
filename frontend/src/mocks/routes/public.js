// Routes du faux backend : espace public et authentification.
import { COUNTRIES_URL } from '../../services/candidat/countriesService';
import { DEMO_USERS } from '../data';

const page = list => ({ count: list.length, next: null, previous: null, results: list });
const tokensFor = role => ({ access: `demo-access-${role}`, refresh: `demo-refresh-${role}` });
const userInfo = role => ({ ...DEMO_USERS[role], pathPhoto: null, misc: undefined });

/** Utilisateur « professeur » renvoyé par verify-is-prof (jeton « demo:<rôle> » en mode démo). */
function authProf(idToken) {
  const role = String(idToken || '').startsWith('demo:') ? String(idToken).slice(5) : 'professeur';
  const u = DEMO_USERS[role] && role !== 'candidat' && role !== 'scolarite' ? DEMO_USERS[role] : DEMO_USERS.professeur;
  return { ...u, pathPhoto: null, ...tokensFor(role), grade: 'PES', nombreProposer: 0, nombreEncadrer: 0 };
}

export default [
  // --- espace public
  ['GET', '/api/get-calendrier/', ({ db }) => db.calendrier],
  ['GET', '/api/formation-doctorale/', ({ db }) => page(db.formations)],
  ['GET', '/api/get_labo_candidat/', ({ db }) => page(db.laboratoires)],
  ['GET', COUNTRIES_URL, ({ db }) => ({
    error: false,
    msg: 'countries and cities retrieved',
    data: db.pays.map(country => ({ country, cities: [] })),
  })],
  // --- authentification (n'importe quel identifiant est accepté)
  ['POST', '/api/token/', () => tokensFor('candidat')],
  ['POST', '/api/token/refresh/', () => ({ access: 'demo-access-refreshed' })],
  ['GET', '/api/get-user-info/', () => userInfo('candidat')],
  ['POST', '/api/login_scolarite/', () => ({ ...tokensFor('scolarite'), ...userInfo('scolarite') })],
  ['POST', '/api/verify-is-prof/', ({ body }) => authProf(body?.token)],
  // --- inscription / mot de passe
  ['POST', '/api/confirm-email/', () => ({})],
  ['POST', '/api/verify-token/', () => ({ nom: 'Démo', prenom: 'Candidat', email: 'candidat.demo@example.com' })],
  ['POST', '/api/register/candidat/', () => ({})],
  ['POST', '/api/request-password-reset/', () => ({})],
  ['PATCH', '/api/perform-password-reset/', () => ({})],
];
