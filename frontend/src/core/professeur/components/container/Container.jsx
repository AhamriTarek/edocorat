// Port de src/app/core/professeur/components/container/container.component.{ts,html,css} (Angular, ContainerComponent)
// Sélecteur Angular : [app-container] — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';
import HeaderProf from '../header/HeaderProf';
import Options from '../options/Options';

export default function Container({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-container="" className={className} {...hostAttrs}>
      <HeaderProf />
      <Options />
      <router-outlet></router-outlet>
      <Outlet />
    </Host>
  );
}
