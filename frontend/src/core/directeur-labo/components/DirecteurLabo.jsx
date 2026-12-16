// Port de src/app/core/directeur-labo/components/directeur-labo.component.{ts,html,css} (Angular, DirecteurLaboComponent)
// Sélecteur Angular : app-directeur-labo — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';

export default function DirecteurLabo({ className, ...hostAttrs }) {

  return (
    <app-directeur-labo className={className} {...hostAttrs}>
      <router-outlet></router-outlet>
      <Outlet />
    </app-directeur-labo>
  );
}
