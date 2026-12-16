// Port de src/app/core/candidat/components/candidat.component.{ts,html,css} (Angular, CandidatComponent)
// Sélecteur Angular : [app-candidat] — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';
import Container from './container/Container';

export default function Candidat({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-candidat="" className={className} {...hostAttrs}>
      <Container />
      <router-outlet></router-outlet>
      <Outlet />
    </Host>
  );
}
