// Port de src/app/core/directeur-ced/components/principale-ced/principale-ced.component.{ts,html,css} (Angular, PrincipaleCedComponent)
// Sélecteur Angular : [app-principale-ced] — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';
import DirecteurCedHeader from '../directeur-ced-header/DirecteurCedHeader';
import DirecteurCedOptions from '../directeur-ced-options/DirecteurCedOptions';

export default function PrincipaleCed({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-principale-ced="" className={className} {...hostAttrs}>
      <DirecteurCedHeader />
      <DirecteurCedOptions />
      <router-outlet></router-outlet>
      <Outlet />
    </Host>
  );
}
