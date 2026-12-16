// Connexion Google des professeurs : équivalent de SocialAuthService.signIn(GoogleLoginProvider)
// (@abacritt/angularx-social-login) avec Google Identity Services (GIS).
// La promesse renvoie un objet { idToken, ... } comme AuthUser, que l'appelant transmet à
// AuthService.loginProfessor(idToken).
// Sans client ID configuré (VITE_GOOGLE_CLIENT_ID vide), un message explicatif est affiché et la
// promesse renvoie undefined (aucun plantage).
import swal from 'sweetalert';
import { GOOGLE_CLIENT_ID } from '../config/env';

const GIS_SRC = 'https://accounts.google.com/gsi/client';
let gisPromise = null;

function loadGis() {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!gisPromise) {
    gisPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = GIS_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => { gisPromise = null; reject(new Error('Google Identity Services indisponible')); };
      document.head.appendChild(script);
    });
  }
  return gisPromise;
}

/** Fenêtre simple contenant le bouton « Se connecter avec Google » ; se ferme au clic hors du bouton ou à la connexion. */
function showGoogleButton(onCancel) {
  if (document.getElementById('edoc-google-overlay')) return;
  const overlay = document.createElement('div');
  overlay.id = 'edoc-google-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:100000;display:flex;align-items:center;justify-content:center';
  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:8px;padding:24px 32px;text-align:center;font-family:system-ui,sans-serif';
  const title = document.createElement('p');
  title.textContent = 'Connexion professeur';
  title.style.cssText = 'margin:0 0 12px;font-weight:600;color:#003556';
  const slot = document.createElement('div');
  box.append(title, slot);
  overlay.append(box);
  const close = () => overlay.remove();
  overlay.addEventListener('click', e => { if (e.target === overlay) { close(); onCancel(); } });
  document.body.append(overlay);
  window.google.accounts.id.renderButton(slot, { theme: 'outline', size: 'large', text: 'signin_with', locale: 'fr' });
  window.__edocCloseGoogleOverlay = close;
}

export function isGoogleConfigured() {
  return GOOGLE_CLIENT_ID.length > 0;
}

/** Ouvre la connexion Google ; résout { idToken, provider } ou undefined. */
export async function signInWithGoogle() {
  if (!isGoogleConfigured()) {
    await swal(
      'Connexion Google non configurée',
      "Renseignez VITE_GOOGLE_CLIENT_ID dans frontend/.env.development (client ID OAuth Google), ou activez le mode démo (VITE_USE_MOCK=true).",
      'info',
    );
    return undefined;
  }
  await loadGis();
  return new Promise(resolve => {
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      auto_select: false,
      cancel_on_tap_outside: true,
      callback: response => { window.__edocCloseGoogleOverlay?.(); resolve({ idToken: response.credential, authToken: response.credential, provider: 'GOOGLE' }); },
    });
    window.google.accounts.id.prompt(notification => {
      if (notification.isNotDisplayed?.() || notification.isSkippedMoment?.() || notification.isDismissedMoment?.()) {
        const reason = notification.getNotDisplayedReason?.() || notification.getSkippedReason?.() || notification.getDismissedReason?.();
        if (reason === 'credential_returned') return;
        // One Tap indisponible (bloqué, déjà refusé, navigateur…) : on affiche le bouton officiel Google dans une fenêtre
        showGoogleButton(() => resolve(undefined));
      }
    });
  });
}

const googleAuth = { signInWithGoogle, isGoogleConfigured };
export default googleAuth;
