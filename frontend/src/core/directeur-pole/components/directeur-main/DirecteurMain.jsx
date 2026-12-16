// Port de src/app/core/directeur-pole/components/directeur-main/directeur-main.component.{ts,html,css} (Angular, DirecteurMainComponent)
// Sélecteur Angular : app-directeur-main — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';
import Header from '../header/Header';

export default function DirecteurMain({ className, ...hostAttrs }) {

  return (
    <app-directeur-main className={className} {...hostAttrs}>
      <div className="container-scroller">
        <Header />
        <router-outlet></router-outlet>
        <Outlet />
      </div>
      {/* <app-footer></app-footer> */}
    </app-directeur-main>
  );
}
