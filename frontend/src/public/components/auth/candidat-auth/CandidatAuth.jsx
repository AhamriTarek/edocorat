// Port de src/app/public/components/auth/candidat-auth/candidat-auth.component.{ts,html,css} (Angular, CandidatAuthComponent)
// Sélecteur Angular : app-candidat-auth — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';

export default function CandidatAuth({ className, ...hostAttrs }) {

  return (
    <app-candidat-auth className={className} {...hostAttrs}>
      {/* ---to allow nested children routes to work in angular */}
      <router-outlet></router-outlet>
      <Outlet />
    </app-candidat-auth>
  );
}
