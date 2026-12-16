// Port de src/app/auth/token-storage.service.ts (mêmes clés localStorage : tk, rtk, tkdt).
import { REFRESH_TOKEN_KEY, TOKEN_INSERT_DATE_TIME, TOKEN_KEY } from '../utils/constants';
import { getDaysDelta } from '../utils/date';

export function checkIfTokenIsOld() {
  const lastTkInsert = window.localStorage.getItem(TOKEN_INSERT_DATE_TIME);
  if (!lastTkInsert) return true;
  const days = Math.abs(getDaysDelta(Date.parse(lastTkInsert), new Date()));
  if (days > 0) return true;
  return false;
}

export function storeTokens(token, refreshToken = undefined) {
  window.localStorage.setItem(TOKEN_KEY, token);
  if (refreshToken) {
    window.localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    window.localStorage.setItem(TOKEN_INSERT_DATE_TIME, new Date().toString());
  }
}

export function getAuthToken() {
  return window.localStorage.getItem(TOKEN_KEY);
}

export function getRefreshToken() {
  return window.localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function updateAuthToken(token) {
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearTokens() {
  window.localStorage.clear();
}

const tokenStorage = { checkIfTokenIsOld, storeTokens, getAuthToken, getRefreshToken, updateAuthToken, clearTokens };
export default tokenStorage;
