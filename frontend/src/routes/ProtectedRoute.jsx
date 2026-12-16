// Equivalent de canActivate / canActivateChild : la vérification est refaite à chaque navigation
// dans la zone protégée. En cas d'échec, comme les guards Angular : identifiants effacés
// (userLoggedInAndInGroup), redirection vers la page du guard, et la page demandée n'est pas affichée.
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { isUserLoggedInAndInGroup, userLoggedInAndInGroup } from '../services/authService';
import { navigateByUrl } from '../services/navigation';

function firstFailingGuard(guards) {
  return guards.find(g => g.group && !isUserLoggedInAndInGroup(g.group)) || null;
}

export default function ProtectedRoute({ guards, children }) {
  const { pathname } = useLocation();
  const failing = firstFailingGuard(guards);

  useEffect(() => {
    if (failing) {
      userLoggedInAndInGroup(failing.group); // efface les identifiants, comme verify()
      navigateByUrl(failing.redirectTo);
    }
  }, [failing, pathname]);

  if (failing) return null;
  return children ?? <Outlet />;
}
