// Port de src/app/core/directeur-ced/components/directeur-ced-options/directeur-ced-options.component.{ts,html,css} (Angular, DirecteurCedOptionsComponent)
// Sélecteur Angular : [app-directeur-ced-options] — élément hôte reproduit ci-dessous.
import NgLink from '../../../../shared/router/NgLink';

export default function DirecteurCedOptions({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-directeur-ced-options="" className={className} {...hostAttrs}>
      <div className="d-flex justify-content-center align-items-center border border-primary">
        <nav className="navbar navbar-expand-lg navbar-light text-primary">
          <div className="container-fluid">
            <button className="navbar-toggler mb-3" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
              <div className="navbar-nav">
                <NgLink as="button" routerLink={"/ced/sujetced"} className="btn btn-outline-primary mx-3" type="button" routerLinkActive="active">
                  Sujets
                </NgLink>
                <NgLink as="button" routerLink={"/ced/candidatced"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  Candidats
                </NgLink>
                <NgLink as="button" routerLink={"/ced/commissionced"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  Commissions
                </NgLink>
                <NgLink as="button" routerLink={"/ced/resultatced"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  Resultats
                </NgLink>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </Host>
  );
}
