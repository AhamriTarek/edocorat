// Port des guards Angular (src/app/guards/*.guard.ts) : groupe exigé + redirection en cas d'échec.
// Chaque guard appelle AuthService.userLoggedInAndInGroup(groupe), qui efface les identifiants
// (localStorage) si la vérification échoue, puis redirige.
import {
  CANDIDAT_GROUP_NAME,
  D_CED_GROUP_NAME,
  D_LABO_GROUP_NAME,
  D_POLE_GROUP_NAME,
  D_SCOLARITE_GROUP_NAME,
  PROFESSEUR_GROUP_NAME,
} from '../utils/constants';

export const IsCandidatGuard = { name: 'IsCandidatGuard', group: CANDIDAT_GROUP_NAME, redirectTo: '/home/candidat/login' };
export const IsProfessorGuard = { name: 'IsProfessorGuard', group: PROFESSEUR_GROUP_NAME, redirectTo: '/home/connexion' };
export const IsCEDGuard = { name: 'IsCEDGuard', group: D_CED_GROUP_NAME, redirectTo: '/home/connexion' };
// is-dpole.guard.ts
export const IsDPoleGuard = { name: 'IsDPoleGuard', group: D_POLE_GROUP_NAME, redirectTo: '/home/connexion' };
// is-dlabo.guard.ts : la classe Angular s'appelle aussi « IsDPoleGuard » mais vérifie directeur_labo.
// Elle n'est utilisée par aucune route (labo-routing importe celle de is-dpole.guard.ts).
export const IsDLaboGuard = { name: 'IsDPoleGuard (is-dlabo.guard.ts)', group: D_LABO_GROUP_NAME, redirectTo: '/home/connexion' };
export const IsDScolariteGuard = { name: 'IsDScolariteGuard', group: D_SCOLARITE_GROUP_NAME, redirectTo: '/home/connexion' };
// auth.guard.ts : renvoie toujours true (non utilisé par les routes).
export const AuthGuard = { name: 'AuthGuard', group: null, redirectTo: null };
