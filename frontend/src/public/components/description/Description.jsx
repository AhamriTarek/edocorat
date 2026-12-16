// Port de src/app/public/components/description/description.component.{ts,html,css} (Angular, DescriptionComponent)
// Sélecteur Angular : [app-description] — élément hôte reproduit ci-dessous.
import './Description.css';
import { useTranslate } from '../../../i18n';

export default function Description({ as: Host = 'div', className, ...hostAttrs }) {
  const { t } = useTranslate();

  return (
    <Host app-description="" className={className} {...hostAttrs}>
      <div className="row bg-white mt-5 shadow mb-5" _ngcontent-pub-description="">
        <div className="container col-md-6 col-lg-6 col-sm-12 d-flex justify-content-center align-items-center" _ngcontent-pub-description="">
          <img className="p-3 rounded" src="/assets/images/usmba-logo-mini.png" alt="université sidi mohamed ben abdellah" srcSet="" _ngcontent-pub-description="" />
          <div className="overlay" _ngcontent-pub-description="">
            <div className="text" _ngcontent-pub-description="">
              {t('home.description.USMBA')}{" "}
              <br _ngcontent-pub-description="" />
              <small className="text-primary text-center" _ngcontent-pub-description="">
                {"- "}{t('home.description.pole_digitalisation')}{" -"}
              </small>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-6 col-sm-12 d-flex" _ngcontent-pub-description="">
          <h5 className="lh-base text-color" _ngcontent-pub-description="">
            {t('home.description.description')}
          </h5>
        </div>
      </div>
    </Host>
  );
}
