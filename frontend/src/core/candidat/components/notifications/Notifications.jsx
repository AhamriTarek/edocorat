// Port de src/app/core/candidat/components/notifications/notifications.component.{ts,html,css} (Angular, NotificationsComponent)
// Sélecteur Angular : app-notifications — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import NotificationType from '../../../../enums/NotificationType';
import { useTranslate } from '../../../../i18n';
import { getNotifications as fetchNotifications, sendSubjectChosen } from '../../../../services/candidat/candidatNotificationsService';
import NgbModal from '../../../../shared/ngb/NgbModal';
import NgLink from '../../../../shared/router/NgLink';
import Alert from '../../../../shared/components/alert/Alert';

export default function Notifications({ className, ...hostAttrs }) {
  const { t } = useTranslate();
  const [authorized, setAuthorized] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [resultats, setResultats] = useState([]);
  const [alert, setAlert] = useState(undefined);
  const [loading, setLoading] = useState(false);
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // ngOnInit -> getNotifications()
  useEffect(() => {
    fetchNotifications()
      .then(res => {
        setIsFetchingItems(false);
        const resultatsList = [];
        const notificationsList = [];
        let isAuthorized = true;
        res.results.forEach(x => {
          if (x.type.toLocaleLowerCase() === NotificationType.res.toLocaleLowerCase()) {
            resultatsList.push(x);
            resultatsList.forEach(sel => {
              if (sel['selected']) {
                isAuthorized = false;
              }
            });
          }
          if (x.type.toLocaleLowerCase() === NotificationType.com.toLocaleLowerCase()) {
            notificationsList.push(x);
          }
        });
        setResultats(resultatsList);
        setNotifications(notificationsList);
        setAuthorized(isAuthorized);
      })
      .catch(() => {});
  }, []);

  const openModal = () => setModalOpen(true);

  const choseSubject = x => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    sendSubjectChosen(x)
      .then(() => {
        openModal();
        setLoading(false);
        setAlert({ type: 'success', message: 'cofirmé avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  return (
    <app-notifications className={className} {...hostAttrs}>
      {(alert) && (
        <Alert data={alert} />
      )}
      {(loading) && (
        <Alert data={alert} />
      )}
      <h3 className="text-primary mt-3 border border-bottom border-primary text-center p-3">
        {t('candidat.notifications')}
      </h3>
      {(isFetchingItems) && (
        <div>
          <h4>
            <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
          </h4>
        </div>
      )}
      {(!isFetchingItems) && (
        <div>
          {(notifications)?.map((n, i) => (
            <ul key={i} className="list-group mt-3">
              <p className="h5">
                {t('candidat.notifications_details.conseil_1')}
              </p>
              <li className="list-group-item">
                <span className="text-primary fw-bold">
                  {"date de commission : "}
                </span>
                {n?.commission?.dateCommission}
              </li>
              <li className="list-group-item">
                <span className="text-primary fw-bold">
                  {"sujet : "}
                </span>
                {" "}{n?.sujet?.titre}
              </li>
              <li className="list-group-item">
                <span className="text-primary fw-bold">
                  {"heure : "}
                </span>
                {n?.commission?.heure}
              </li>
              <li className="list-group-item">
                <span className="text-primary fw-bold">
                  {"lieu de commission : "}
                </span>
                {" "}{n?.commission?.lieu}
              </li>
            </ul>
          ))}
        </div>
      )}
      <h3 className="text-primary mt-3 border border-bottom border-primary text-center p-3">
        Résultats
      </h3>
      {(!isFetchingItems) && (
        <div>
          <p className="h5">
            veuillez choisir un sujet parmi ces sujet(s)
          </p>
          {(resultats)?.map((x, i) => (
            <ul key={i} className="list-group mt-3">
              <li className="list-group-item">
                <div className="row">
                  <div className="col col-6">
                    <span className="text-primary fw-bold text-center">
                      {"Sujet : "}
                    </span>
                    {" "}{x.sujet?.titre}{" "}
                  </div>
                  <div className="col col-6 d-flex flex-wrap justify-content-between align-items-center">
                    <button className="col-3 btn btn-primary my-1" type="button" disabled={!authorized} onClick={() => { choseSubject(x) }}>
                      <i className="bi bi-check-circle"></i>
                      {" confirmer"}
                    </button>
                    <div className="col-5">
                      {(x['selected']) && (
                        <NgLink as="button" routerLink={"/candidat/demande_inscription"} className="row btn btn-primary my-1 text-wrap" type="button">
                          <i className="bi bi-check-circle"></i>
                          {"imprimer demande d'inscription"}
                        </NgLink>
                      )}
                      {(x['selected']) && (
                        <button className="row btn btn-primary my-1 text-wrap" onClick={() => { openModal() }} type="button">
                          <i className="bi bi-check-circle"></i>
                          constitution du dossier
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          ))}
        </div>
      )}
      {/* modal */}
      <NgbModal show={modalOpen} ariaLabelledBy="modal-basic-title" onClose={() => setModalOpen(false)} onDismiss={() => setModalOpen(false)}>
      {() => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLongTitle">
                constitution du dossier
              </h5>
            </div>
            <div className="modal-body">
              <div>
                <ul className="list-group mb-3">
                  <li className="list-group-item">
                    <a href="https://edoctorat.usmba.ac.ma/static/piecesfournir.pdf" target="_blank">
                      {t('candidat.notifications_details.piece_fournir')}
                    </a>
                  </li>
                  <li className="list-group-item">
                    <a href="https://edoctorat.usmba.ac.ma/static/iltizam.pdf" target="_blank">
                      {"Télécharger la déclaration sur l'honneur à légaliser/تحميل التصريح بالشرف "}
                    </a>
                  </li>
                  <li className="list-group-item">
                    <a href="https://edoctorat.usmba.ac.ma/static/recu.pdf" target="_blank">
                      Reçu / وصل
                    </a>
                  </li>
                  <li className="list-group-item">
                    <a href="https://edoctorat.usmba.ac.ma/static/demandebourse.pdf" target="_blank">
                      {" Demande de bourse / طلب منحة"}
                    </a>
                  </li>
                  <li className="list-group-item">
                    <a href="https://edoctorat.usmba.ac.ma/static/charte.pdf" target="_blank">
                      {" Charte de thèse / ميثاق الاطروحة"}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </>
      )}
      </NgbModal>
    </app-notifications>
  );
}
