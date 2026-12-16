// Port de src/app/shared/components/page-not-found/page-not-found.component.{ts,html,css} (Angular, PageNotFoundComponent)
// Sélecteur Angular : app-page-not-found — élément hôte reproduit ci-dessous.
import NgLink from '../../../shared/router/NgLink';

export default function PageNotFound({ className, ...hostAttrs }) {

  return (
    <app-page-not-found className={className} {...hostAttrs}>
      <div className="page-wrap d-flex flex-row align-items-center mt-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 text-center">
              <span className="display-1 h1 d-block text-primary fs-bold d-6">
                404
              </span>
              <div className="mb-4 lead font-weight-bold text-primary">
                {"La page que vous cherchez n'existe pas"}
              </div>
              <NgLink as="a" routerLink={"/home/infos"} className="btn btn-outline-primary">
                {"revenez vers l'accueil"}
              </NgLink>
            </div>
          </div>
        </div>
      </div>
    </app-page-not-found>
  );
}
