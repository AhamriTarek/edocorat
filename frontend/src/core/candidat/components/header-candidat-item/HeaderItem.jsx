// Port de src/app/core/candidat/components/header-candidat-item/header-item.component.{ts,html,css} (Angular, HeaderItemComponent)
// Sélecteur Angular : [app-header-item] — élément hôte reproduit ci-dessous.
import { useState } from 'react';
import { translateService, useTranslate } from '../../../../i18n';
import { logout as authLogout } from '../../../../services/authService';

export default function HeaderItem({ as: Host = 'div', className, ...hostAttrs }) {
  // constructeur Angular : translate.addLangs(['fr', 'ar']); translate.setDefaultLang('fr');
  useState(() => {
    translateService.addLangs(['fr', 'ar']);
    translateService.setDefaultLang('fr');
  });
  const { t, translate } = useTranslate();
  const [selectedLang, setSelectedLang] = useState(null);

  const switchLang = lang => {
    translate.use(lang);
  };
  const logout = () => {
    authLogout();
  };

  return (
    <Host app-header-item="" className={className} {...hostAttrs}>
      <nav className="navbar navbar-expand navbar-primary bg-light border border-bottom-primary shadow">
        <div className="container-fluid">
          <a href="/">
            <img className="img-fluid img-thumbnail" src="/assets/images/usmba-logo.png" width="200" alt="USMBA" />
          </a>
        </div>
        <div className="col-4 container-fluid justify-content-around aling-items-center">
          <div className="col-1">
            <select className="form-control form-control-sm" value={selectedLang ?? translate.currentLang ?? translate.getLangs()[0]} onChange={($event) => { setSelectedLang($event.target.value); switchLang($event.target.value) }}>
              {(translate.getLangs())?.map((language, i) => (
                <option key={i} value={language}>
                  {" "}{language}{" "}
                </option>
              ))}
            </select>
          </div>
          <a className="btn btn-primary btn-sm" onClick={() => { logout() }}>
            <span className="font-weight-bold">
              <i className="bi bi-box-arrow-right"></i>
              {" "}{t('candidat.deconnexion')}
            </span>
          </a>
        </div>
      </nav>
    </Host>
  );
}
