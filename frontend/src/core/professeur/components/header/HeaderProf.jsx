// Port de src/app/core/professeur/components/header/header-prof.component.{ts,html,css} (Angular, HeaderProfComponent)
// Sélecteur Angular : [app-header-prof] — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { currentUserSnapshot, logout as authLogout, subscribeCurrentUser } from '../../../../services/authService';
import NgLink from '../../../../shared/router/NgLink';

export default function HeaderProf({ as: Host = 'div', className, ...hostAttrs }) {
  const [prof, setProf] = useState(currentUserSnapshot);
  // constructeur : abonnement à currentUserSubjet (utilisateurs définis seulement)
  useEffect(() => subscribeCurrentUser(uinfo => { if (uinfo !== undefined) setProf(uinfo); }), []);
  const logout = () => {
    authLogout();
  };

  return (
    <Host app-header-prof="" className={className} {...hostAttrs}>
      <div className="container-fluid">
        <nav className="navbar navbar-light bg-light">
          <div className="container-fluid">
            <a className="navbar-brand">
              <img className="img-fluid img-thumbnail" src="/assets/images/usmba-logo.png" width="180" height="40" alt="" srcSet="" />
            </a>
            <div className="d-flex justify-content-around align-items-center w-70">
              <div className="nav-item dropdown">
                <a className="nav-link dropdown-toggle text-primary fs-bold" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <img className="img-thumbnail mx-3" src={prof?.pathPhoto ? prof?.pathPhoto : '/assets/images/unknown_pic.jpg'} width="50" height="50" alt="" srcSet="" />
                </a>
                <ul className="dropdown-menu" aria-labelledby="poles_doctorales">
                  <li>
                    <a className="dropdown-item text-darkblue">
                      directeur pole
                    </a>
                  </li>
                  <li>
                    <NgLink as="a" routerLink={"/labo"} className="dropdown-item text-darkblue">
                      directeur laboratoire
                    </NgLink>
                  </li>
                  <li>
                    <a className="dropdown-item text-darkblue">
                      {"directeur centre d'études doctorales "}
                    </a>
                  </li>
                </ul>
              </div>
              <div className="d-flex justify-content-center align-items-center">
                <span className="text-start">
                  {prof.prenom}{" "}{prof.nom}
                </span>
              </div>
              <button className="btn btn-primary btn-sm mx-3" type="button" onClick={() => { logout() }}>
                <i className="bi bi-box-arrow-right"></i>
                {" deconnexion "}
              </button>
            </div>
          </div>
        </nav>
      </div>
    </Host>
  );
}
