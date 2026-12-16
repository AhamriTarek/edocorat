// Port de src/app/core/directeur-ced/components/main-ced/main-ced.component.{ts,html,css} (Angular, MainCedComponent)
// Sélecteur Angular : [app-main-ced] — élément hôte reproduit ci-dessous.
import PrincipaleCed from '../principale-ced/PrincipaleCed';

export default function MainCed({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-main-ced="" className={className} {...hostAttrs}>
      <PrincipaleCed />
    </Host>
  );
}
