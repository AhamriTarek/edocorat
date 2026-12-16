// Port de src/app/public/components/footer/footer.component.{ts,html,css} (Angular, FooterComponent)
// Sélecteur Angular : [app-footer] — élément hôte reproduit ci-dessous.
import './Footer.css';
import { useTranslate } from '../../../i18n';

export default function Footer({ as: Host = 'div', className, ...hostAttrs }) {
  const { t } = useTranslate();

  return (
    <Host app-footer="" className={className} {...hostAttrs}>
      {/* Footer */}
      <footer className="text-color text-center" _ngcontent-pub-footer="">
        <div className="container p-4" _ngcontent-pub-footer="">
          <section className="mb-4" _ngcontent-pub-footer="">
            {/* youtubek */}
            <a className="btn btn-outline-primary btn-floating m-1" href="#!" role="button" _ngcontent-pub-footer="">
              <i className="bi bi-youtube" _ngcontent-pub-footer=""></i>
            </a>
            {/* linkedin */}
            <a className="btn btn-outline-primary btn-floating m-1" href="#!" role="button" _ngcontent-pub-footer="">
              <i className="bi bi-facebook" _ngcontent-pub-footer=""></i>
            </a>
            {/* Instagram */}
            <a className="btn btn-outline-primary btn-floating m-1" href="#!" role="button" _ngcontent-pub-footer="">
              <i className="bi bi-instagram" _ngcontent-pub-footer=""></i>
            </a>
            {/* Linkedin */}
            <a className="btn btn-outline-primary btn-floating m-1" href="#!" role="button" _ngcontent-pub-footer="">
              <i className="bi bi-linkedin" _ngcontent-pub-footer=""></i>
            </a>
          </section>
          {/* Section: Form */}
          <section className="" _ngcontent-pub-footer="">
            <form action="" onSubmit={($event) => { $event.preventDefault(); }} noValidate _ngcontent-pub-footer="">
              {/* Grid row */}
              <div className="row d-flex justify-content-center" _ngcontent-pub-footer="">
                {/* Grid column */}
                <div className="col-auto" _ngcontent-pub-footer="">
                  <p className="pt-2" _ngcontent-pub-footer="">
                    {" "}{t('home.footer.email_footer')}{" "}
                  </p>
                </div>
                <div className="col-md-5 col-12" _ngcontent-pub-footer="">
                  <div className="form-outline form-primary mb-4" _ngcontent-pub-footer="">
                    <input className="form-control" type="email" _ngcontent-pub-footer="" />
                  </div>
                </div>
                <div className="col-auto" _ngcontent-pub-footer="">
                  {/* Submit button */}
                  <button className="btn btn-outline-primary mb-4" type="submit" _ngcontent-pub-footer="">
                    {" "}{t('home.footer.abonnement')}{" "}
                  </button>
                </div>
              </div>
            </form>
          </section>
          <section className="mb-4" _ngcontent-pub-footer="">
            <img className="mb-3" src="/assets/images/usmba-logo.png" width="300" height="70" _ngcontent-pub-footer="" />
            <p _ngcontent-pub-footer="">
              {" "}{t('home.footer.description')}{" "}
            </p>
          </section>
          {/* Section: Text */}
          {/* Section: Links */}
          <section className="mt-3" _ngcontent-pub-footer="">
            {/* Grid row */}
            <div className="row" _ngcontent-pub-footer="">
              {/* Grid column */}
              <div className="col-4 mb-4 mb-md-0" _ngcontent-pub-footer="">
                <h5 className="fw-bold" _ngcontent-pub-footer="">
                  {" "}{t('home.footer.doctorat')}
                </h5>
                <ul className="list-group list-group-flush mt-3" _ngcontent-pub-footer="">
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {" "}{t('home.footer.a_propos')}
                    </a>
                  </li>
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      FAQ
                    </a>
                  </li>
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {" "}{t('home.footer.contact')}
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-4 mb-4 mb-md-0" _ngcontent-pub-footer="">
                <h5 className="fw-bold" _ngcontent-pub-footer="">
                  {" "}{t('home.footer.prof')}
                </h5>
                <ul className="list-group list-group-flush mt-3" _ngcontent-pub-footer="">
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {" "}{t('home.footer.formation')}
                    </a>
                  </li>
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {" "}{t('home.footer.mobilite')}
                    </a>
                  </li>
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {t('home.footer.Pole_recherche')}
                    </a>
                  </li>
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {t('home.footer.proc')}
                    </a>
                  </li>
                </ul>
              </div>
              {/* Grid column */}
              {/* Grid column */}
              <div className="col-4 mb-4 mb-md-0" _ngcontent-pub-footer="">
                <h5 className="fw-bold" _ngcontent-pub-footer="">
                  {" "}{t('home.footer.plus')}
                </h5>
                <ul className="list-group list-group-flush mt-3" _ngcontent-pub-footer="">
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {t('home.footer.Appel')}
                    </a>
                  </li>
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {t('home.footer.cite')}
                    </a>
                  </li>
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {t('home.footer.president')}
                    </a>
                  </li>
                  <li className="list-group-item" _ngcontent-pub-footer="">
                    <a className="nav-link text-primary" href="#!" _ngcontent-pub-footer="">
                      {t('home.footer.cooperation')}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
        <div className="text-center shadow p-3 text-color fw-bold" _ngcontent-pub-footer="">
          {" ©2022 e-doctorat | Université Sidi Mohamed Ben Abdellah (USMBA) "}
        </div>
      </footer>
    </Host>
  );
}
