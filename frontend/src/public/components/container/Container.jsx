// Port de src/app/public/components/container/container.component.{ts,html,css} (Angular, ContainerComponent)
// Sélecteur Angular : app-container — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';
import Footer from '../footer/Footer';
import Header from '../header/Header';

export default function Container({ className, ...hostAttrs }) {

  return (
    <app-container className={className} {...hostAttrs}>
      <Header />
      <router-outlet></router-outlet>
      <Outlet />
      <Footer />
    </app-container>
  );
}
