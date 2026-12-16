// Port de src/app/public/components/conseils/conseils.component.{ts,html,css} (Angular, ConseilsComponent)
// Sélecteur Angular : [app-conseils] — élément hôte reproduit ci-dessous.
import './Conseils.css';
import { useTranslate } from '../../../i18n';

export default function Conseils({ as: Host = 'div', className, ...hostAttrs }) {
  const { t } = useTranslate();

  return (
    <Host app-conseils="" className={className} {...hostAttrs}>
      <div className="col-md-12 text-darkblue text-center heading-bx" _ngcontent-pub-conseils="">
        <h3 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3" _ngcontent-pub-conseils="">
          {t('home.conseils.conseils')}
        </h3>
      </div>
      <div className="carousel slide ms-5 me-5" id="carouselExampleCaptions" data-bs-ride="carousel" _ngcontent-pub-conseils="">
        <div className="carousel-indicators" _ngcontent-pub-conseils="">
          <button className="active" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" aria-current="true" aria-label="Slide 1" _ngcontent-pub-conseils=""></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2" _ngcontent-pub-conseils=""></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3" _ngcontent-pub-conseils=""></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="3" aria-label="Slide 4" _ngcontent-pub-conseils=""></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="4" aria-label="Slide 5" _ngcontent-pub-conseils=""></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="5" aria-label="Slide 6" _ngcontent-pub-conseils=""></button>
        </div>
        <div className="carousel-inner" _ngcontent-pub-conseils="">
          <div className="carousel-item active" _ngcontent-pub-conseils="">
            <div className="carousel-caption d-md-block text-dark i rounded" _ngcontent-pub-conseils="">
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" _ngcontent-pub-conseils="" />
              <h5 _ngcontent-pub-conseils="">
                {t('home.conseils.titre1')}
              </h5>
              <p _ngcontent-pub-conseils="">
                {" "}{t('home.conseils.text1')}{" "}
              </p>
            </div>
          </div>
          <div className="carousel-item" _ngcontent-pub-conseils="">
            <div className="carousel-caption d-md-block i text-dark rounded" _ngcontent-pub-conseils="">
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" _ngcontent-pub-conseils="" />
              <h5 _ngcontent-pub-conseils="">
                {t('home.conseils.titre2')}
              </h5>
              <p _ngcontent-pub-conseils="">
                {" "}{t('home.conseils.text2')}{" "}
              </p>
            </div>
          </div>
          <div className="carousel-item" _ngcontent-pub-conseils="">
            <div className="carousel-caption d-md-block i text-dark rounded" _ngcontent-pub-conseils="">
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" _ngcontent-pub-conseils="" />
              <h5 _ngcontent-pub-conseils="">
                {t('home.conseils.titre3')}
              </h5>
              <p _ngcontent-pub-conseils="">
                {" "}{t('home.conseils.text3')}{" "}
              </p>
            </div>
          </div>
          <div className="carousel-item" _ngcontent-pub-conseils="">
            <div className="carousel-caption d-md-block i text-dark rounded" _ngcontent-pub-conseils="">
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" _ngcontent-pub-conseils="" />
              <h5 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3" _ngcontent-pub-conseils="">
                {t('home.conseils.titre4')}
              </h5>
              <p _ngcontent-pub-conseils="">
                {" "}{t('home.conseils.text4')}{" "}
              </p>
            </div>
          </div>
          <div className="carousel-item" _ngcontent-pub-conseils="">
            <div className="carousel-caption d-md-block i text-dark rounded" _ngcontent-pub-conseils="">
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" _ngcontent-pub-conseils="" />
              <h5 _ngcontent-pub-conseils="">
                {t('home.conseils.titre5')}
              </h5>
              <p _ngcontent-pub-conseils="">
                {" "}{t('home.conseils.text5')}{" "}
              </p>
            </div>
          </div>
          <div className="carousel-item" _ngcontent-pub-conseils="">
            <div className="carousel-caption d-md-block i text-dark rounded" _ngcontent-pub-conseils="">
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" _ngcontent-pub-conseils="" />
              <h5 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3" _ngcontent-pub-conseils="">
                {t('home.conseils.titre6')}
              </h5>
              <p _ngcontent-pub-conseils="">
                {" "}{t('home.conseils.text6')}{" "}
              </p>
            </div>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev" _ngcontent-pub-conseils="">
          <span className="carousel-control-prev-icon" aria-hidden="true" _ngcontent-pub-conseils=""></span>
          <span className="visually-hidden" _ngcontent-pub-conseils="">
            Previous
          </span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next" _ngcontent-pub-conseils="">
          <span className="carousel-control-next-icon" aria-hidden="true" _ngcontent-pub-conseils=""></span>
          <span className="visually-hidden" _ngcontent-pub-conseils="">
            Next
          </span>
        </button>
      </div>
    </Host>
  );
}
