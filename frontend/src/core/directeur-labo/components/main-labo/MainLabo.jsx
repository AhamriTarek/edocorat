// Port de src/app/core/directeur-labo/components/main-labo/main-labo.component.{ts,html,css} (Angular, MainLaboComponent)
// Sélecteur Angular : app-main-labo — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';
import Header from '../header/Header';
import Options from '../options/Options';

export default function MainLabo({ className, ...hostAttrs }) {

  return (
    <app-main-labo className={className} {...hostAttrs}>
      <Header />
      <Options />
      <router-outlet></router-outlet>
      <Outlet />
    </app-main-labo>
  );
}
