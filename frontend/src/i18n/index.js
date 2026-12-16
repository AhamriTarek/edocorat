// Equivalent de ngx-translate (TranslateModule + TranslateHttpLoader) avec i18next / react-i18next.
//  - mêmes fichiers : /assets/i18n/<langue>.json (copiés depuis src/assets/i18n de l'Angular) ;
//  - mêmes clés (« home.footer.contact »…) ; langue par défaut / de repli : 'fr' ;
//  - translate.getLangs() / addLangs() / setDefaultLang() / use() / currentLang reproduits
//    (currentLang reste indéfini tant que use() n'a pas été appelé, comme dans ngx-translate) ;
//  - tant que les traductions ne sont pas chargées, le texte affiché est vide (pipe translate).
import i18n from 'i18next';
import { useSyncExternalStore } from 'react';
import { initReactI18next, useTranslation } from 'react-i18next';

const httpLoader = {
  type: 'backend',
  init() {},
  read(language, namespace, callback) {
    fetch(`/assets/i18n/${language}.json`)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(data => callback(null, data))
      .catch(err => callback(err, false));
  },
};

i18n
  .use(httpLoader)
  .use(initReactI18next)
  .init({
    lng: 'fr',
    fallbackLng: 'fr',
    load: 'currentOnly',
    ns: ['translation'],
    defaultNS: 'translation',
    keySeparator: '.',
    nsSeparator: false,
    returnNull: false,
    interpolation: { escapeValue: false, prefix: '{{', suffix: '}}' },
    react: { useSuspense: false },
    showSupportNotice: false,
  });

// --- état « TranslateService » (langues déclarées, langue courante) ---
let langs = [];
let currentLang;
const listeners = new Set();
const emit = () => listeners.forEach(l => l());
const subscribe = l => { listeners.add(l); return () => listeners.delete(l); };
let snapshot = { langs, currentLang };
const getSnapshot = () => snapshot;
const refresh = () => { snapshot = { langs, currentLang }; emit(); };
// addLangs() est appelé pendant le rendu (constructeur du composant Angular) : instantané mis à
// jour tout de suite, notification des autres abonnés différée.
const refreshLater = () => { snapshot = { langs, currentLang }; queueMicrotask(emit); };

export const translateService = {
  addLangs(list) {
    let changed = false;
    for (const l of list) if (!langs.includes(l)) { langs = [...langs, l]; changed = true; }
    if (changed) refreshLater();
  },
  getLangs: () => langs,
  setDefaultLang(lang) {
    if (i18n.options.fallbackLng !== lang) i18n.options.fallbackLng = lang;
  },
  use(lang) {
    return i18n.changeLanguage(lang).then(() => { currentLang = lang; refresh(); });
  },
  get currentLang() { return currentLang; },
};

/**
 * Hook utilisé par les composants : t('clé') (pipe translate) et l'objet translate
 * (getLangs, currentLang, use…), avec rendu à jour quand la langue change.
 */
export function useTranslate() {
  const { t, ready } = useTranslation();
  const state = useSyncExternalStore(subscribe, getSnapshot);
  const translate = {
    ...translateService,
    getLangs: () => state.langs,
    currentLang: state.currentLang,
  };
  return { t: ready ? t : () => '', translate };
}

export default i18n;
