// Port de src/app/core/candidat/components/candidat-main/candidat-main.component.{ts,html,css} (Angular, CandidatMainComponent)
// Sélecteur Angular : app-candidat-main — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';

export default function CandidatMain({ className, ...hostAttrs }) {

  return (
    <app-candidat-main className={className} {...hostAttrs}>
      <router-outlet></router-outlet>
      <Outlet />
    </app-candidat-main>
  );
}
