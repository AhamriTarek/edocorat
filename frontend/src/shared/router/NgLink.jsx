// Equivalent des directives routerLink / routerLinkActive d'Angular 13.
//  - sur <a> : href calculé, clic gauche sans touche de modification -> navigation interne ;
//  - sur un autre élément (button, li…) : navigation au clic, tabindex="0" ajouté (comme Angular) ;
//  - routerLinkActive : classes ajoutées quand l'URL courante contient le lien (comparaison
//    par segments, comme Angular par défaut) ou lui est égale si activeOptions.exact.
import { useLocation, useNavigate, useResolvedPath } from 'react-router-dom';
import { ngClass } from '../../utils/ng';

function toUrl(routerLink) {
  if (Array.isArray(routerLink)) {
    return routerLink.map((p, i) => (i === 0 ? String(p) : String(p).replace(/^\/+/, ''))).join('/').replace(/\/{2,}/g, '/');
  }
  return routerLink == null ? '' : String(routerLink);
}

function segments(path) {
  return path.split('/').filter(Boolean).map(s => {
    try { return decodeURIComponent(s); } catch { return s; }
  });
}

function isUrlActive(currentPath, linkPath, exact = false) {
  const cur = segments(currentPath);
  const link = segments(linkPath);
  if (exact) return cur.length === link.length && link.every((s, i) => s === cur[i]);
  return link.length <= cur.length && link.every((s, i) => s === cur[i]);
}

export default function NgLink({
  as: Tag = 'a',
  routerLink,
  routerLinkActive,
  activeOptions,
  className,
  onClick,
  children,
  ...rest
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const resolved = useResolvedPath(toUrl(routerLink));
  // Angular laisse l'apostrophe telle quelle dans l'URL (React Router la code en %27)
  const href = (resolved.pathname + (resolved.search || '') + (resolved.hash || '')).replace(/%27/g, "'");
  const active = routerLinkActive ? isUrlActive(location.pathname, resolved.pathname, activeOptions?.exact) : false;
  const cls = ngClass(className, active ? routerLinkActive : null);

  const handleClick = event => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (Tag === 'a') {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (typeof rest.target === 'string' && rest.target !== '_self') return;
      event.preventDefault();
    }
    navigate(href);
  };

  const extra = {};
  if (typeof routerLink === 'string') extra.routerlink = routerLink;
  if (routerLinkActive) extra.routerlinkactive = routerLinkActive;
  if (Tag === 'a') extra.href = href;
  else if (rest.tabIndex === undefined) extra.tabIndex = 0;

  return (
    <Tag {...rest} {...extra} className={cls} onClick={handleClick}>
      {children}
    </Tag>
  );
}
