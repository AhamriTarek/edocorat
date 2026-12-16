// Port de src/app/public/components/auth/scolarite-auth/scolarite-auth.component.{ts,html,css} (Angular, ScolariteAuthComponent)
// Sélecteur Angular : app-scolarite-auth — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';

export default function ScolariteAuth({ className, ...hostAttrs }) {

  return (
    <app-scolarite-auth className={className} {...hostAttrs}>
      <router-outlet></router-outlet>
      <Outlet />
    </app-scolarite-auth>
  );
}
