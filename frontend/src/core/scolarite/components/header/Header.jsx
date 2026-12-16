// Port de src/app/core/scolarite/components/header/header.component.{ts,html,css} (Angular, HeaderComponent)
// Sélecteur Angular : app-header — élément hôte reproduit ci-dessous.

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
    </app-header>
  );
}
