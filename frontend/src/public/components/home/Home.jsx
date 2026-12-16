// Port de src/app/public/components/home/home.component.{ts,html,css} (Angular, HomeComponent)
// Sélecteur Angular : [app-home] — élément hôte reproduit ci-dessous.

export default function Home({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-home="" className={className} {...hostAttrs}>
      <div app-container=""></div>
    </Host>
  );
}
