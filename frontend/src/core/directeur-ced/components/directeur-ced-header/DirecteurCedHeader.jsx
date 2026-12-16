// Port de src/app/core/directeur-ced/components/directeur-ced-header/directeur-ced-header.component.{ts,html,css} (Angular, DirecteurCedHeaderComponent)
// Sélecteur Angular : [app-directeur-ced-header] — élément hôte reproduit ci-dessous.

import { logout as authLogout } from '../../../../services/authService';

export default function DirecteurCedHeader({ as: Host = 'div', className, ...hostAttrs }) {
  const logout = () => {
    authLogout();
  };

  return (
    <Host app-directeur-ced-header="" className={className} {...hostAttrs}>
      <div className="container-fluid">
        <div className="row p-3">
          <div className="d-flex col col-sm-1 col-md-10 col-lg-10">
            <img className="img-fluid" src="/assets/images/usmba-logo.png" width="180" height="40" alt="" srcSet="" />
          </div>
          <div className="col col-sm-11 col-md-2 col-lg-2">
            <div className="d-flex flex-wrap justify-content-between align-items-center">
              <img className="img-thumbnail" src="/assets/images/test_purposes.jpg" width="40" height="40" alt="" srcSet="" />
              <button className="btn btn-primary btn-sm" type="button" onClick={() => { logout() }}>
                deconnexion
              </button>
            </div>
          </div>
        </div>
      </div>
    </Host>
  );
}
