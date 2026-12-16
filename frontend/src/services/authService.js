// Port de src/app/auth/auth.service.ts : mêmes URLs, mêmes corps, mêmes messages d'erreur,
// mêmes clés localStorage (via tokenStorage) et même logique de vérification des groupes.
import { API_URL } from '../config/env';
import { STATUS_AUTH_OK, USER_INFO } from '../utils/constants';
import { http, HttpErrorResponse } from './http';
import { navigateByUrl } from './navigation';
import tokenStorage from './tokenStorage';

// --- currentUserSubjet (BehaviorSubject<UserInfo | undefined>) ---
// Comme en Angular, la valeur initiale est lue à la « construction » du service, c.-à-d. à sa
// première utilisation, puis n'est mise à jour que par updateUserInfo().
const listeners = new Set();
let currentUser;
let constructed = false;
function construct() {
  if (!constructed) { constructed = true; currentUser = getCurrentUser(); }
}

/** Valeur courante de currentUserSubjet (lecture synchrone d'un BehaviorSubject). */
export function currentUserSnapshot() {
  construct();
  return currentUser;
}

/** Abonnement à l'utilisateur courant (équivalent de currentUserSubjet.subscribe). */
export function subscribeCurrentUser(listener) {
  construct();
  listeners.add(listener);
  listener(currentUser);
  return () => listeners.delete(listener);
}
function nextCurrentUser(info) {
  currentUser = info;
  listeners.forEach(l => l(info));
}

export function loginCandidat(email, password) {
  construct();
  clearCredentials();
  return new Promise((resolve, reject) => {
    http.post(`${API_URL}/api/token/`, { username: email, password }).then(
      data => {
        tokenStorage.storeTokens(data.access, data.refresh);
        getUserInfo(data.access)
          .then(() => resolve(STATUS_AUTH_OK))
          .catch(() => reject("Une erreur inconnue s'est produite de notre part. Essayez de vous connecter plus tard"));
      },
      err => {
        if (err instanceof HttpErrorResponse && err.status === 401) reject("Informations d'identification incorrectes fournies");
        else reject('Vérifiez votre connexion Internet ou réessayez plus tard');
      },
    );
  });
}

export function loginScolarite(username, password) {
  construct();
  return new Promise((resolve, reject) => {
    clearCredentials();
    http.post(`${API_URL}/api/login_scolarite/`, { username, password }).then(
      data => {
        tokenStorage.storeTokens(data['access'], data['refresh']);
        saveUserInfo(data);
        resolve(data);
      },
      err => {
        if (err instanceof HttpErrorResponse && err.status === 401) reject("Informations d'identification incorrectes fournies");
        else reject('Vérifiez votre connexion Internet ou réessayez plus tard');
      },
    );
  });
}

export function loginProfessor(idToken) {
  construct();
  clearCredentials();
  return new Promise((resolve, reject) => {
    http.post(`${API_URL}/api/verify-is-prof/`, { token: idToken }).then(
      authData => {
        tokenStorage.storeTokens(authData.access, authData.refresh);
        const userInfo = {
          email: authData.email,
          groups: authData.groups,
          nom: authData.nom,
          prenom: authData.prenom,
          pathPhoto: authData.pathPhoto,
          misc: {
            grade: authData.grade,
            nombreProposer: authData.nombreProposer,
            nombreEncadrer: authData.nombreEncadrer,
          },
        };
        saveUserInfo(userInfo);
        resolve(true);
      },
      () => reject(false),
    );
  });
}

function getUserInfo(accessToken) {
  return new Promise((resolve, reject) => {
    http.get(`${API_URL}/api/get-user-info/`, { headers: { Authorization: `Bearer ${accessToken}` } }).then(
      userInfo => {
        saveUserInfo(userInfo);
        resolve(true);
      },
      () => reject(false),
    );
  });
}

export function refreshAuthToken() {
  construct();
  const rtk = tokenStorage.getRefreshToken();
  return http.post(`${API_URL}/api/token/refresh/`, { refresh: rtk });
}

export function saveUserInfo(info) {
  window.localStorage.setItem(USER_INFO, JSON.stringify(info));
  // écart : les écrans déjà abonnés voient l'utilisateur dès la connexion (l'Angular ne le diffuse qu'à updateUserInfo)
  construct();
  nextCurrentUser(info);
}

export function getCurrentUser() {
  const info = JSON.parse(window.localStorage.getItem(USER_INFO) || '{}');
  if (Object.keys(info).length <= 0) return undefined;
  return info;
}

export function updateUserInfo(nom, prenom, pathPhoto) {
  construct();
  const info = getCurrentUser();
  if (!info) return;
  info.nom = nom;
  info.prenom = prenom;
  info.pathPhoto = pathPhoto;
  saveUserInfo(info);
  nextCurrentUser(info);
}

export function clearCredentials() {
  construct();
  tokenStorage.clearTokens();
  window.localStorage.removeItem(USER_INFO);
}

export function logout() {
  construct();
  clearCredentials();
  navigateByUrl('/home/connexion');
}

/** Vérification utilisée par tous les guards (efface les identifiants en cas d'échec). */
export function userLoggedInAndInGroup(group) {
  construct();
  if (!isUserLoggedInAndInGroup(group)) {
    clearCredentials();
    return false;
  }
  return true;
}

/** Même vérification que userLoggedInAndInGroup, sans effet de bord (utilisable pendant le rendu). */
export function isUserLoggedInAndInGroup(group) {
  if (tokenStorage.checkIfTokenIsOld()) return false;
  const user = JSON.parse(window.localStorage.getItem(USER_INFO) ?? '{}');
  if (Object.keys(user).length === 0) return false;
  if (!user.groups) return false;
  if (user.groups.indexOf(group) <= -1) return false;
  return true;
}

const authService = {
  loginCandidat, loginScolarite, loginProfessor, refreshAuthToken, saveUserInfo, getCurrentUser,
  updateUserInfo, clearCredentials, logout, userLoggedInAndInGroup, isUserLoggedInAndInGroup, subscribeCurrentUser, currentUserSnapshot,
};
export default authService;
