// Port de src/app/core/candidat/components/side-left-compte/side-compte.component.{ts,html,css} (Angular, SideCompteComponent)
// Sélecteur Angular : [app-side-compte] — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import './SideCompte.css';
import { API_URL } from '../../../../config/env';
import { subscribeCurrentUser } from '../../../../services/authService';
import { getConfigInfo } from '../../../../services/candidat/candidatService';
import { getNotifications } from '../../../../services/candidat/candidatNotificationsService';
import { useTranslate } from '../../../../i18n';
import NgLink from '../../../../shared/router/NgLink';

export default function SideCompte({ as: Host = 'div', className, ...hostAttrs }) {
  const { t } = useTranslate();
  const [candidatInfo, setCandidatInfo] = useState(undefined);
  const [nbrNotifications, setNbrNotifications] = useState(0);
  // actual_date, date_debut, date_fin, disablePostuler : calculés par getConfigInfo() dans l'Angular
  // (disablePostuler n'est lu par aucun template : seule la requête est conservée)

  // ngOnInit
  useEffect(() => {
    getConfigInfo().then(res => {
      const actual_date = new Date().toJSON().slice(0, 10).replace(/-/g, '/');
      const date_fin = res.date_fin_postuler_sujet_candidat;
      if (actual_date > date_fin) {
        // disablePostuler = !disablePostuler
      }
    });
    const unsubscribe = subscribeCurrentUser(uinfo => {
      if (uinfo === undefined) return;
      const info = { ...uinfo };
      if (info.pathPhoto && info.pathPhoto.indexOf(API_URL) <= -1) {
        info.pathPhoto = `${API_URL}${info.pathPhoto}`;
      }
      setCandidatInfo(info);
    });
    getNotifications()
      .then(res => {
        setNbrNotifications(res.results.length);
      })
      .catch(() => {});
    return unsubscribe;
  }, []);

  return (
    <Host app-side-compte="" className={className} {...hostAttrs}>
      <div className="card w-100" _ngcontent-cand-side-compte="">
        <div className="card-header" _ngcontent-cand-side-compte="">
          <img className="img-fluid" src={candidatInfo?.pathPhoto ? candidatInfo?.pathPhoto : '/assets/images/unknown_pic.jpg'} alt="image candidat" _ngcontent-cand-side-compte="" />
        </div>
        <div className="card-body" _ngcontent-cand-side-compte="">
          <h5 className="card-title text-center" _ngcontent-cand-side-compte="">
            {candidatInfo?.prenom}{" "}{candidatInfo?.nom}{" "}
          </h5>
          <p className="card-text text-center text-primary" _ngcontent-cand-side-compte="">
            {candidatInfo?.email}
          </p>
        </div>
        <ul className="list-group list-group-flush" _ngcontent-cand-side-compte="">
          <li className="list-group-item" _ngcontent-cand-side-compte="">
            <NgLink as="a" routerLink={"/candidat/info_personnels"} className="nav-link btn btn-primary text-light" _ngcontent-cand-side-compte="" routerLinkActive="_active">
              <i className="bi bi-person-workspace" _ngcontent-cand-side-compte=""></i>
              {" "}{t('candidat.informations_personnels')}{" "}
            </NgLink>
          </li>
          <li className="list-group-item" _ngcontent-cand-side-compte="">
            <NgLink as="a" routerLink={"/candidat/parcours"} className="nav-link btn btn-primary text-light" _ngcontent-cand-side-compte="" routerLinkActive="_active">
              <i className="bi bi-person-rolodex" _ngcontent-cand-side-compte=""></i>
              {" "}{t('candidat.parcours.parcours')}{" "}
            </NgLink>
          </li>
          <li className="list-group-item" _ngcontent-cand-side-compte="">
            {/* -[class.disabled]="disablePostuler" - */}
            <NgLink as="a" routerLink={"/candidat/postuler"} className="nav-link btn btn-primary text-light" _ngcontent-cand-side-compte="" routerLinkActive="_active">
              <i className="bi bi-bar-chart-steps" _ngcontent-cand-side-compte=""></i>
              {" "}{t('candidat.postuler')}{" "}
            </NgLink>
          </li>
          <li className="list-group-item" _ngcontent-cand-side-compte="">
            <NgLink as="a" routerLink={"/candidat/notifications"} className="nav-link btn btn-primary text-light" _ngcontent-cand-side-compte="" routerLinkActive="_active">
              <i className="bi bi-bell" _ngcontent-cand-side-compte=""></i>
              {" "}{t('candidat.notifications')}{" "}
              {(nbrNotifications > 0) && (
                <span className="bg-danger text-light p-1 rounded" _ngcontent-cand-side-compte="">
                  {" "}{nbrNotifications}{" "}
                </span>
              )}
            </NgLink>
          </li>
        </ul>
      </div>
    </Host>
  );
}
