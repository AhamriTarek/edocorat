// Port de src/app/core/candidat/components/container/container.component.{ts,html,css} (Angular, ContainerComponent)
// Sélecteur Angular : [app-container] — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';
import HeaderItem from '../header-candidat-item/HeaderItem';
import SideCompte from '../side-left-compte/SideCompte';

export default function Container({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-container="" className={className} {...hostAttrs}>
      <HeaderItem className="col-12" />
      <div className="container-fluid mt-5">
        <div className="row">
          <SideCompte className="col col-sm-6 col-lg-3" />
          <div className="col col-sm-6 col-lg-9">
            <router-outlet></router-outlet>
            <Outlet />
          </div>
        </div>
      </div>
    </Host>
  );
}
