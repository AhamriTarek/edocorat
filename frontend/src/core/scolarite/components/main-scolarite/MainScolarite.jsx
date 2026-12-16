// Port de src/app/core/scolarite/components/main-scolarite/main-scolarite.component.{ts,html,css} (Angular, MainScolariteComponent)
// Sélecteur Angular : app-main-scolarite — élément hôte reproduit ci-dessous.

export default function MainScolarite({ className, ...hostAttrs }) {

  return (
    <app-main-scolarite className={className} {...hostAttrs}>
      <div app-container=""></div>
    </app-main-scolarite>
  );
}
