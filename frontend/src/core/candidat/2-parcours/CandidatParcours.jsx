// Port de src/app/core/candidat/components/candidat-parcours/parcours.component.{ts,html,css} (Angular, CandidatParcoursComponent)
// Sélecteur Angular : [app-candidat-parcours] — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';

export default function CandidatParcours({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-candidat-parcours="" className={className} {...hostAttrs}>
      <div className="container-fluid mt-5">
        <div className="row">
          <div className="col-12">
            <div className="form-card">
              <div className="row">
                <div className="col-sm-12 col-12">
                  <div className="m-12">
                    <div>
                      <p className="text-primary font-weight-bold">
                        {"Le lien de votre CV va appraitre ici après téléchargement : "}
                      </p>
                    </div>
                    <label className="text-danger" htmlFor="formFile">
                      Importer votre CV:
                    </label>
                    <input className="form-control btn-outline-primary" type="file" accept="application/pdf" required />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* -diplomes vont appraitre ici- */}
          <router-outlet></router-outlet>
          <Outlet />
        </div>
      </div>
    </Host>
  );
}
