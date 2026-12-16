// Petites aides qui reproduisent la sémantique des templates Angular dans le JSX.

/**
 * Equivalent de [ngClass] / [class.x] : fusionne une classe statique et des expressions
 * (chaîne, tableau ou objet { classe: condition }).
 */
export function ngClass(...parts) {
  const out = [];
  const add = p => {
    if (!p) return;
    if (typeof p === 'string') { out.push(...p.split(/\s+/).filter(Boolean)); return; }
    if (Array.isArray(p)) { p.forEach(add); return; }
    if (typeof p === 'object') {
      for (const [k, v] of Object.entries(p)) if (v) out.push(...k.split(/\s+/).filter(Boolean));
    }
  };
  parts.forEach(add);
  return [...new Set(out)].join(' ') || undefined;
}

/** Interpolation Angular {{ x }} dans un attribut : null/undefined -> ''. */
export function ng(value) {
  return value === null || value === undefined ? '' : String(value);
}

/**
 * href="javascript:..." statique (rendu tel quel par Angular) : React 19 bloque ces URL dans les
 * props, l'attribut est donc posé directement sur l'élément DOM.
 */
export function jsHref(url) {
  return { ref: el => { if (el) el.setAttribute('href', url); } };
}

/**
 * Equivalent de [checked]="expr" : la propriété DOM n'est écrite que lorsque la valeur de
 * l'expression change (Angular ne la réécrit pas sinon : une case cochée par l'utilisateur
 * reste cochée tant que l'expression garde la même valeur).
 */
const lastChecked = new WeakMap();
export function boundChecked(value) {
  return el => {
    if (!el) return;
    if (!lastChecked.has(el) || lastChecked.get(el) !== value) {
      el.checked = !!value;
      lastChecked.set(el, value);
    }
  };
}
