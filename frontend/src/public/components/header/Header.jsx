// Port de src/app/public/components/header/header.component.{ts,html,css} (Angular, HeaderComponent)
// Sélecteur Angular : [app-header] — élément hôte reproduit ci-dessous.
import { useState } from 'react';
import './Header.css';
import { translateService, useTranslate } from '../../../i18n';
import NgLink from '../../../shared/router/NgLink';

export default function Header({ as: Host = 'div', className, ...hostAttrs }) {
  // constructeur Angular : translate.addLangs(['fr', 'ar', 'eng', 'ce']); translate.setDefaultLang('fr');
  useState(() => {
    translateService.addLangs(['fr', 'ar', 'eng', 'ce']);
    translateService.setDefaultLang('fr');
  });
  const { t, translate } = useTranslate();
  // option sélectionnée : [selected]="language === translate.currentLang" (aucune au départ -> 1re)
  const [selectedLang, setSelectedLang] = useState(null);

  const switchLang = lang => {
    translate.use(lang);
  };

  return (
    <Host app-header="" className={className} {...hostAttrs}>
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow" _ngcontent-pub-header="">
        <div className="container" _ngcontent-pub-header="">
          <a className="navbar-brand" href="" _ngcontent-pub-header="">
            <img className="img-fluid img-thumbnail" src="/assets/images/usmba-logo.png" width="180" height="40" alt="université sidi mohammed ben abdellah" srcSet="" _ngcontent-pub-header="" />
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation" _ngcontent-pub-header="">
            <span className="navbar-toggler-icon" _ngcontent-pub-header=""></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarResponsive" _ngcontent-pub-header="">
            <ul className="navbar-nav ms-auto" _ngcontent-pub-header="">
              <li className="nav-item dropdown" _ngcontent-pub-header="">
                <a className="text-color nav-link dropdown-toggle" href="#ced" id="poles_doctorales" role="button" data-bs-toggle="dropdown" aria-expanded="false" _ngcontent-pub-header="">
                  <span className="display-15" _ngcontent-pub-header="">
                    {" "}{t('home.Pole_doctorat')}
                  </span>
                </a>
                <ul className="dropdown-menu" aria-labelledby="poles_doctorales" _ngcontent-pub-header="">
                  <li _ngcontent-pub-header="">
                    <NgLink as="a" routerLink={"/home/description"} className="dropdown-item text-color" _ngcontent-pub-header="">
                      Description
                    </NgLink>
                  </li>
                  <li _ngcontent-pub-header="">
                    <a className="dropdown-item text-darkblue" href="#ced" _ngcontent-pub-header="">
                      {"Centre D'Etudes Docotrales"}
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item" _ngcontent-pub-header="">
                <a className="nav-link text-color" href="#labo" _ngcontent-pub-header="">
                  {t('home.laboratoire_recherche')}
                </a>
              </li>
              <li className="nav-item" _ngcontent-pub-header="">
                <a className="nav-link text-color" _ngcontent-pub-header="">
                  {t('home.formation_doctorale')}
                </a>
              </li>
              <li className="nav-item dropdown" _ngcontent-pub-header="">
                <a className="nav-link dropdown-toggle brand-primary text-color" href="#" id="reglements" role="button" data-bs-toggle="dropdown" aria-expanded="false" _ngcontent-pub-header="">
                  {" "}{t('home.Reglement_candidature')}{" "}
                </a>
                <ul className="dropdown-menu" aria-labelledby="reglements" _ngcontent-pub-header="">
                  <li _ngcontent-pub-header="">
                    <a className="dropdown-item text-darkblue" href="reglement/" _ngcontent-pub-header="">
                      Charte de Doctorat
                    </a>
                  </li>
                  <li _ngcontent-pub-header="">
                    <a className="dropdown-item text-darkblue" href="reglement/postule" _ngcontent-pub-header="">
                      Comment Candidater
                    </a>
                  </li>
                  <li _ngcontent-pub-header="">
                    <a className="dropdown-item text-darkblue" href="/home/candidat/pre-register" style={{ visibility: "hidden" }} _ngcontent-pub-header="">
                      Candidater
                    </a>
                  </li>
                  <li _ngcontent-pub-header="">
                    <a className="dropdown-item text-color" _ngcontent-pub-header="">
                      guide
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item" _ngcontent-pub-header="">
                <NgLink as="a" routerLink={"/home/connexion"} className="nav-link text-color fw-bold" _ngcontent-pub-header="">
                  {t('home.connecter')}{" "}
                </NgLink>
              </li>
              <li className="nav-item d-flex justify-content-center align-items-center" _ngcontent-pub-header="">
                <select className="form-control form-control-sm" value={selectedLang ?? translate.currentLang ?? translate.getLangs()[0]} onChange={($event) => { setSelectedLang($event.target.value); switchLang($event.target.value) }} _ngcontent-pub-header="">
                  {(translate.getLangs())?.map((language, i) => (
                    <option key={i} value={language} _ngcontent-pub-header="">
                      {" "}{language}{" "}
                    </option>
                  ))}
                </select>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </Host>
  );
}
