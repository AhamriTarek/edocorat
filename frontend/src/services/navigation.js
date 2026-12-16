// Equivalent de Router.navigateByUrl() utilisable hors des composants (services, guards).
// Le navigateur React Router est enregistré par <NavigationBridge> (src/App.jsx).
let navigateFn = null;

export function setNavigator(fn) {
  navigateFn = fn;
}

export function navigateByUrl(url) {
  if (navigateFn) navigateFn(url);
  else window.location.assign(url);
}
