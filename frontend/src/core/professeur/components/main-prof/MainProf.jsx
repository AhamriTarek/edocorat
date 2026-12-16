// Port de src/app/core/professeur/components/main-prof/main-prof.component.{ts,html,css} (Angular, MainProfComponent)
// Sélecteur Angular : [app-main-prof] — élément hôte reproduit ci-dessous.
import Container from '../container/Container';

export default function MainProf({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-main-prof="" className={className} {...hostAttrs}>
      <Container />
    </Host>
  );
}
