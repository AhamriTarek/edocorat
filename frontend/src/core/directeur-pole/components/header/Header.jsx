// Port de src/app/core/directeur-pole/components/header/header.component.{ts,html,css} (Angular, HeaderComponent)
// Sélecteur Angular : app-header — élément hôte reproduit ci-dessous.
import NgLink from '../../../../shared/router/NgLink';

import { logout as authLogout } from '../../../../services/authService';

export default function Header({ className, ...hostAttrs }) {
  const logout = () => {
    authLogout();
  };

  return (
    <app-header className={className} {...hostAttrs}>
      <div className="container-fluid">
        <nav className="navbar navbar-light bg-light">
          <div className="container-fluid">
            <a className="navbar-brand">
              <img className="img-fluid img-thumbnail" src="/assets/images/usmba-logo.png" width="180" height="40" alt="" srcSet="" />
            </a>
            <div className="d-flex justify-content-around align-items-center w-70">
              <img className="img-thumbnail mx-3" src={'/assets/images/unknown_pic.jpg'} width="50" height="50" alt="" srcSet="" />
              <div className="d-flex justify-content-center align-items-center">
                <span className="text-start"></span>
              </div>
              <button className="btn btn-primary btn-sm mx-3" type="button" onClick={() => { logout() }}>
                <i className="bi bi-box-arrow-right"></i>
                {" deconnexion "}
              </button>
            </div>
          </div>
        </nav>
      </div>
      <div className="d-flex justify-content-center align-items-center border border-primary">
        <nav className="navbar navbar-expand-lg navbar-light text-primary">
          <div className="container-fluid">
            <button className="navbar-toggler mb-3" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
              <div className="navbar-nav">
                <NgLink as="button" routerLink={"/pole/sujets"} className="btn btn-outline-primary mx-3" type="button" routerLinkActive="active">
                  Sujets
                </NgLink>
                <NgLink as="button" routerLink={"/pole/candidat"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  Candidats
                </NgLink>
                <NgLink as="button" routerLink={"/pole/commission"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  Commissions
                </NgLink>
                <NgLink as="button" routerLink={"/pole/calendrier"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  Calendrier
                </NgLink>
                <NgLink as="button" routerLink={"/pole/communiquer"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  Communiquer
                </NgLink>
                <NgLink as="button" routerLink={"/pole/inscription"} className="btn btn-outline-primary mx-3" routerLinkActive="active">
                  Inscription
                </NgLink>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </app-header>
  );
}
