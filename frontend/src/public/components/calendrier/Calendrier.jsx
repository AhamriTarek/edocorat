// Port de src/app/public/components/calendrier/calendrier.component.{ts,html,css} (Angular, CalendrierComponent)
// Sélecteur Angular : [app-calendrier] — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import './Calendrier.css';
import { CalendrierType } from '../../../enums/CalendrierType';
import { getCalenders } from '../../../services/public/calendarService';
import { useTranslate } from '../../../i18n';

export default function Calendrier({ as: Host = 'div', className, ...hostAttrs }) {
  const { t } = useTranslate();
  const [CalendarProf, setCalendarProf] = useState([]);
  const [CalendarDoctorant, setCalendarDoctorant] = useState([]);
  const [isFetchingInfo, setIsFetchingInfo] = useState(true);
  const [errorText] = useState(undefined);

  // ngOnInit -> getData()
  useEffect(() => {
    getCalenders().then(data => {
      setIsFetchingInfo(false);
      const calendar = [...data];
      const prof = [];
      const doctorant = [];
      calendar.forEach(k => {
        if (k.pour.toLocaleLowerCase() === CalendrierType.Calendar_Prof.toLocaleLowerCase()) {
          prof.push(k);
        }
        if (k.pour.toLocaleLowerCase() === CalendrierType.Calendar_Prof_Candidat.toLocaleLowerCase()) {
          doctorant.push(k);
        }
      });
      setCalendarProf(prof);
      setCalendarDoctorant(doctorant);
    });
  }, []);

  return (
    <Host app-calendrier="" className={className} {...hostAttrs}>
      <div className="container-fluid mt-10" _ngcontent-pub-calendrier="">
        <div className="row" _ngcontent-pub-calendrier="">
          <h3 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 text-start p-3 rounded" _ngcontent-pub-calendrier="">
            <i className="bi bi-calendar4-week" _ngcontent-pub-calendrier=""></i>
            {" "}{t('home.calendrier.calendrier')}
            {(isFetchingInfo) && (
              <div _ngcontent-pub-calendrier="">
                <h4 className="mt-3" _ngcontent-pub-calendrier="">
                  <img src="/assets/images/connexion/loading.webp" width="300" height="100" _ngcontent-pub-calendrier="" />
                </h4>
              </div>
            )}
          </h3>
          {(!isFetchingInfo) && (
            <div className="card col-md-5 col-lg-5 col-sm-12 m-auto" _ngcontent-pub-calendrier="">
              <div className="bg-image hover-zoom" _ngcontent-pub-calendrier="">
                <img className="card-img-top" src="/assets/images/home/calendrier/etudiant_calendrier1.jpg" alt="Card image cap" _ngcontent-pub-calendrier="" />
              </div>
              <div className="card-body" _ngcontent-pub-calendrier="">
                <h5 className="card-title p-3 border-start border-bottom border-end shadow rounded border-3 border-primary text-color text-center" _ngcontent-pub-calendrier="">
                  <i className="bi bi-person-workspace" _ngcontent-pub-calendrier=""></i>
                  {" "}{t('home.calendrier.calendrier-prof')}
                </h5>
              </div>
              {(errorText) && (
                <h5 className="col-sm-12 col-lg-5 text-white text-center bg-danger m-auto p-3" _ngcontent-pub-calendrier="">
                  {" "}{errorText}{" "}
                </h5>
              )}
              {(CalendarProf)?.map((b, i) => (
                <ul key={i} className="list-unstyled" _ngcontent-pub-calendrier="">
                  <li className="list-group-item calendar-text text-color" _ngcontent-pub-calendrier="">
                    <i className="bi bi-list" _ngcontent-pub-calendrier=""></i>
                    {" "}{b?.action}{" de "}
                    <span className="text-primary fw-bold" _ngcontent-pub-calendrier="">
                      {b?.dateDebut}
                    </span>
                    {" à "}
                    <span className="text-danger fw-bold" _ngcontent-pub-calendrier="">
                      {b?.dateFin}
                    </span>
                  </li>
                </ul>
              ))}
            </div>
          )}
          {(!isFetchingInfo) && (
            <div className="card col-md-5 col-lg-5 col-sm-12 m-auto" _ngcontent-pub-calendrier="">
              <img className="card-img-top" src="/assets/images/ced/team2.JPG" alt="Card image cap" _ngcontent-pub-calendrier="" />
              <div className="card-body" _ngcontent-pub-calendrier="">
                <h5 className="card-title border-start border-bottom border-end shadow rounded border-3 border-primary p-3 text-color text-center" _ngcontent-pub-calendrier="">
                  <i className="bi bi-people" _ngcontent-pub-calendrier=""></i>
                  {" "}{t('home.calendrier.calendrier-doctorant')}
                </h5>
              </div>
              {(CalendarDoctorant)?.map((k, i) => (
                <ul key={i} className="list-unstyled" _ngcontent-pub-calendrier="">
                  <li className="list-group-item calendar-text text-color" _ngcontent-pub-calendrier="">
                    <i className="bi bi-list fw-bold text-primary" _ngcontent-pub-calendrier=""></i>
                    {" "}{k.action}{" de "}
                    <span className="text-primary fw-bold" _ngcontent-pub-calendrier="">
                      {k.dateDebut}
                    </span>
                    {" à "}
                    <span className="text-danger fw-bold" _ngcontent-pub-calendrier="">
                      {k.dateFin}
                    </span>
                  </li>
                </ul>
              ))}
            </div>
          )}
        </div>
      </div>
    </Host>
  );
}
