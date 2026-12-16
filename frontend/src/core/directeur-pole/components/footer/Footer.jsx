// Port de src/app/core/directeur-pole/components/footer/footer.component.{ts,html,css} (Angular, FooterComponent)
// Sélecteur Angular : app-footer — élément hôte reproduit ci-dessous.

export default function Footer({ className, ...hostAttrs }) {

  return (
    <app-footer className={className} {...hostAttrs}>
      <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
        <div className="col-md-4 d-flex align-items-center">
          <a className="mb-3 me-2 mb-md-0 text-muted text-decoration-none lh-1" href="/">
            <img className="bi" src="/static/assets/images/logo-mini.png" alt="" width="30" height="30" />
          </a>
          <span className="text-muted">
            © 2021 USMBA, Pôle Digitalisation.
          </span>
        </div>
      </footer>
    </app-footer>
  );
}
