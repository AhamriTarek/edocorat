// Port de src/app/core/directeur-pole/components/directeur-pole.component.{ts,html,css} (Angular, DirecteurPoleComponent)
// Sélecteur Angular : app-directeur-pole — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';

export default function DirecteurPole({ className, ...hostAttrs }) {

  return (
    <app-directeur-pole className={className} {...hostAttrs}>
      <router-outlet></router-outlet>
      <Outlet />
    </app-directeur-pole>
  );
}
