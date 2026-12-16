// Port de src/app/core/directeur-labo/components/options/options.component.{ts,html,css} (Angular, OptionsComponent)
// Sélecteur Angular : [app-options] — élément hôte reproduit ci-dessous.
import NgLink from '../../../../shared/router/NgLink';

export default function Options({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-options="" className={className} {...hostAttrs}>
      <div className="d-flex justify-content-center align-items-center border border-primary">
        <nav className="navbar navbar-expand-lg navbar-light text-primary">
          <div className="container-fluid">
            <button className="navbar-toggler mb-3" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
              <div className="navbar-nav">
                <NgLink as="button" routerLink={"/labo/sujets"} className="btn btn-outline-primary mx-3" type="button" routerLinkActive="active">
                  {" Sujets "}
                </NgLink>
                <NgLink as="button" routerLink={"/labo/candidats"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  {" Candidats "}
                </NgLink>
                <NgLink as="button" routerLink={"/labo/commissions"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  {" Commissions "}
                </NgLink>
                <NgLink as="button" routerLink={"/labo/preselection"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  {" Présélection / Convocation "}
                </NgLink>
                <NgLink as="button" routerLink={"/labo/resultats"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  {" Resultats "}
                </NgLink>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </Host>
  );
}
