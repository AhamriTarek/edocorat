// Port de src/app/core/candidat/components/candidat-mini-header/parcours.component.{ts,html,css} (Angular, ParcoursComponent)
// Sélecteur Angular : [app-parcours] — élément hôte reproduit ci-dessous.
import { Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import swal from 'sweetalert';
import DiplomeType from '../../../../enums/DiplomeType';
import { useTranslate } from '../../../../i18n';
import { TypesDiplomes } from '../../../../services/candidat/candidatService';
import { getInfoDiplomes } from '../../../../services/candidat/candidatParcoursService';
import NgLink from '../../../../shared/router/NgLink';
import { ngClass } from '../../../../utils/ng';

export default function Parcours({ as: Host = 'div', className, ...hostAttrs }) {
  const { t } = useTranslate();
  const [parcours] = useState(() => TypesDiplomes); // ngOnInit : this.parcours = TypesDiplomes
  const [SuccessParcours, setSuccessParcours] = useState(false);
  const [progressBarvalue, setProgressBarvalue] = useState(0);
  const [message, setMessage] = useState('votre dossier est incomplet , veuillez completer votre dossier');

  // ngOnInit
  useEffect(() => {
    getInfoDiplomes().then(res => {
      const diplomes = res.results;
      // mêmes variables locales que l'Angular (les bascules « = !x » se compensent de la même façon)
      let bac_1 = false;
      let bac_2 = false;
      let bac_3 = false;
      let bac_5 = false;
      let bac_6 = false;
      let progress = 0;
      let success = false;
      let msg = 'votre dossier est incomplet , veuillez completer votre dossier';
      diplomes.forEach(x => {
        switch (x.intitule) {
          case DiplomeType.BAC:
            bac_1 = !bac_1;
            progress = 20;
            break;
          case DiplomeType.DUT || DiplomeType.BTS || DiplomeType.DTS || DiplomeType.DEUG || DiplomeType.DEUST:
            bac_2 = !bac_2;
            progress = 40;
            break;
          case DiplomeType.CI || DiplomeType.MASTER || DiplomeType.MASTER_SPECIALISE || DiplomeType.MASTER_EN_SCIENCE_TECHNIQUE:
            bac_5 = !bac_5;
            progress = 70;
            break;
          case DiplomeType.LICENCE || DiplomeType.LICENCE_PROFESSIONNELLE:
            bac_3 = !bac_3;
            progress = 60;
            break;
          case DiplomeType.DOCTORATE_EN_MEDICINE:
            bac_6 = !bac_6;
            progress = 80;
            break;
          default:
            progress = 0;
            break;
        }
      });
      const complete = () => {
        success = !success;
        progress = 100;
        msg = 'félicitations votre dossier est complet !';
        swal({ icon: 'success', text: 'félicitations votre dossier est complet !' });
      };
      if (bac_1 && bac_6) complete();
      if (bac_1 && bac_5) complete();
      if (bac_1 && bac_2 && bac_3 && bac_5) complete();
      if (bac_1 && bac_3 && bac_5) complete();
      setMessage(msg);
      setSuccessParcours(success);
      setProgressBarvalue(progress);
    });
  }, []);

  return (
    <Host app-parcours="" className={className} {...hostAttrs}>
      <div className="container-fluid">
        <div className="progress mb-3 border border-primary">
          <div className={ngClass("progress-bar", SuccessParcours ? 'bg-success' : 'bg-primary')} role="progressbar" aria-valuenow={progressBarvalue.toString()} aria-valuemin="0" aria-valuemax="100" style={{ width: progressBarvalue+'%' }}></div>
        </div>
        <div>
          <p>
            {message}
          </p>
        </div>
        <nav className="navbar navbar-expand-lg navbar-light bg-light border border-primary">
          <ul className="navbar-nav m-auto">
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle brand-primary text-primary font-weight-bold" id="reglements" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                {" Parcours "}
              </a>
              <ul className="dropdown-menu" aria-labelledby="reglements">
                <li>
                  {(parcours)?.map((p, i) => (
                    <NgLink key={i} as="a" routerLink={p.value} className="dropdown-item" routerLinkActive="active">
                      {" "}{t('candidat.parcours.'+p.name)}
                    </NgLink>
                  ))}
                </li>
              </ul>
            </li>
          </ul>
        </nav>
        <router-outlet></router-outlet>
        <Outlet />
      </div>
    </Host>
  );
}
