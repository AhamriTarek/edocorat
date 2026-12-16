// Port de src/app/public/components/welcome/welcome.component.{ts,html,css} (Angular, WelcomeComponent)
// Sélecteur Angular : [app-welcome] — élément hôte reproduit ci-dessous.
import './Welcome.css';
import { useTranslate } from '../../../i18n';

export default function Welcome({ as: Host = 'div', className, ...hostAttrs }) {
  const { t } = useTranslate();

  return (
    <Host app-welcome="" className={className} {...hostAttrs}>
      <div className="carousel slide carousel-fade" id="header-carousel" data-bs-ride="carousel" _ngcontent-pub-welcome="">
        <div className="carousel-inner" _ngcontent-pub-welcome="">
          <div className="carousel-item active" _ngcontent-pub-welcome="">
            <img className="w-100" src="/assets/images/home/welcome/usmba.jpg" alt="Image" _ngcontent-pub-welcome="" />
            <div className="carousel-caption d-flex flex-column align-items-center justify-content-center" _ngcontent-pub-welcome="">
              <div className="p-3" _ngcontent-pub-welcome="">
                <h2 className="div1 text-white animated zoomIn" _ngcontent-pub-welcome="">
                  {" "}{t('home.welcome.doctorat')}
                </h2>
                <div className="div2" _ngcontent-pub-welcome="">
                  <a className="btn btn-outline-primary py-md-3 px-md-5 me-3 animated slideInLeft" href="/home/candidat/pre-register" _ngcontent-pub-welcome="">
                    {t('home.welcome.candidater')}
                  </a>
                  <a className="btn btn-outline-light py-md-3 px-md-5 animated slideInRight" href="/home/connexion" _ngcontent-pub-welcome="">
                    {t('home.welcome.connecter')}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item" _ngcontent-pub-welcome="">
            <img className="w-100" src="/assets/images/home/welcome/usmba2.jpg " alt="Image" _ngcontent-pub-welcome="" />
            <div className="carousel-caption d-flex flex-column align-items-center justify-content-center" _ngcontent-pub-welcome="">
              <h2 className="div1 text-white animated zoomIn" _ngcontent-pub-welcome="">
                {" "}{t('home.welcome.cycle')}{" "}
              </h2>
              <div className="div2" _ngcontent-pub-welcome="">
                <a className="btn btn-outline-primary py-md-3 px-md-5 me-3 animated slideInLeft" href="/home/candidat/pre-register" _ngcontent-pub-welcome="">
                  {" "}{t('home.welcome.candidater')}
                </a>
                <a className="btn btn-outline-light py-md-3 px-md-5 animated slideInRight" href="/home/connexion" _ngcontent-pub-welcome="">
                  {t('home.welcome.connecter')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid facts mt-3" _ngcontent-pub-welcome="">
        <div className="container" _ngcontent-pub-welcome="">
          <div className="row gx-0 shadow" _ngcontent-pub-welcome="">
            <div className="col-lg-4 wow zoomIn" data-wow-delay="0.1s" _ngcontent-pub-welcome="">
              <div className="bg-white border-bottom border-primary border-3 d-flex align-items-center justify-content-center p-4" style={{ height: "150px" }} _ngcontent-pub-welcome="">
                <div className="bg-white border border-primary d-flex align-items-center justify-content-center rounded mb-2" style={{ width: "60px", height: "60px" }} _ngcontent-pub-welcome="">
                  <i className="bi bi-person fs-3 text-color p-3" _ngcontent-pub-welcome=""></i>
                </div>
                <div className="ps-4" _ngcontent-pub-welcome="">
                  <h5 className="text-color mb-0" _ngcontent-pub-welcome="">
                    + 11 000
                  </h5>
                  <h1 className="text-color mb-0" data-toggle="counter-up" _ngcontent-pub-welcome="">
                    {t('home.welcome.candidat')}{" "}
                  </h1>
                </div>
              </div>
            </div>
            <div className="col-lg-4 wow zoomIn" data-wow-delay="0.3s" _ngcontent-pub-welcome="">
              <div className="bg-white border-bottom border-primary border-3 d-flex align-items-center justify-content-center p-4" style={{ height: "150px" }} _ngcontent-pub-welcome="">
                <div className="bg-primary d-flex align-items-center justify-content-center rounded mb-2" style={{ width: "60px", height: "60px" }} _ngcontent-pub-welcome="">
                  <i className="bi bi-kanban fs-3 text-white" _ngcontent-pub-welcome=""></i>
                </div>
                <div className="ps-4" _ngcontent-pub-welcome="">
                  <h5 className="text-color mb-0" _ngcontent-pub-welcome="">
                    + 3000
                  </h5>
                  <h1 className="mb-0 text-color" data-toggle="counter-up" _ngcontent-pub-welcome="">
                    {t('home.welcome.projet')}{" "}
                  </h1>
                </div>
              </div>
            </div>
            <div className="col-lg-4 wow zoomIn" data-wow-delay="0.6s" _ngcontent-pub-welcome="">
              <div className="bg-white border-bottom border-primary border-3 d-flex align-items-center justify-content-center p-4" style={{ height: "150px" }} _ngcontent-pub-welcome="">
                <div className="bg-white border border-primary d-flex align-items-center justify-content-center rounded mb-2" style={{ width: "60px", height: "60px" }} _ngcontent-pub-welcome="">
                  <i className="bi bi-collection fs-3 text-color p-3" _ngcontent-pub-welcome=""></i>
                </div>
                <div className="ps-4" _ngcontent-pub-welcome="">
                  <h5 className="text-color mb-0" _ngcontent-pub-welcome="">
                    20
                  </h5>
                  <h1 className="text-color fs-1" data-toggle="counter-up" _ngcontent-pub-welcome="">
                    {t('home.welcome.formation')}{" "}
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Host>
  );
}
