// Port de src/app/core/directeur-labo/components/preselection/preselection.component.{ts,html,css} (Angular, PreselectionComponent)
// Sélecteur Angular : app-preselection — élément hôte reproduit ci-dessous.
import './Preselection.css';
import Alert from '../../../../shared/components/alert/Alert';
import { useEffect } from 'react';
import { envoyerNotification, getCandidatsSujet, getCommissions, validerCandidat } from '../../../../services/labo/operationsService';
import { useModel } from '../../../../shared/hooks/useModel';
import NgbModal from '../../../../shared/ngb/NgbModal';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function Preselection({ className, ...hostAttrs }) {
  const [m, detectChanges] = useModel(() => ({
    alert: { type: 'loading', message: 'loading' }, alert2: undefined, loading: true, itemsCount: undefined, commissions: [],
    candidatsSujet: undefined, modal: null, commissionNotif: undefined,
  }));
  const { alert, alert2, commissions, itemsCount, candidatsSujet } = m;
  const set = patch => { Object.assign(m, patch); detectChanges(); };

  const loadCommissions = () => getCommissions().then(data => {
    set({ loading: false, commissions: data.results, itemsCount: data.count });
    return data;
  });

  // ngOnInit
  useEffect(() => {
    Promise.all([loadCommissions()]).then(() => {
      set({ alert: { type: 'success', message: 'success' } });
    }).catch(() => {
      set({ alert: { type: 'error', message: 'error' } });
    }).finally(() => {
      set({ loading: false });
      setTimeout(() => set({ alert: undefined }), 3000);
    });
  }, []); // eslint-disable-line

  const onClickSujet = (content, s) => {
    set({ candidatsSujet: [], loading: true, alert: { type: 'loading', message: 'loading' } });
    getCandidatsSujet(s.id).then(data => {
      m.candidatsSujet = data['data'];
      set({ alert: { type: 'success', message: 'success' } });
      open(content);
    }).catch(() => {
      set({ alert: { type: 'error', message: 'error' } });
    }).finally(() => {
      set({ loading: false });
      setTimeout(() => set({ alert: undefined }), 3000);
    });
  };

  const open = content => set({ modal: content });
  // open2(content, c) : la notification n'est envoyée qu'à la confirmation (modal.close)
  const open2 = (content, c) => set({ modal: content, commissionNotif: c });
  const closeModal = () => {
    const c = m.modal === 'mymodal1' ? m.commissionNotif : undefined;
    set({ modal: null });
    if (c) envoyerNotificationFor(c.id);
  };
  const dismissModal = () => set({ modal: null });

  const onIndexChange = offset => {
    if (m.loading) return;
    set({ loading: true });
    getCommissions(offset).then(d => { set({ commissions: d.results }); }).finally(() => set({ loading: false }));
  };

  const onCandidatSelect = item => {
    set({ loading: true, alert2: { type: 'loading', message: 'loading' } });
    const valider = { valider: !item.valider };
    validerCandidat(item.examiner_id, valider).then(() => {
      item.valider = !item.valider;
      set({ alert2: { type: 'success', message: 'success' } });
    }).catch(() => {
      set({ alert2: { type: 'error', message: 'error' } });
    }).finally(() => {
      set({ loading: false });
      setTimeout(() => set({ alert2: undefined }), 300);
    });
  };

  const envoyerNotificationFor = id => {
    set({ loading: true, alert: { type: 'loading', message: 'loading' } });
    envoyerNotification(id).then(() => {
      set({ alert: { type: 'success', message: 'success' } });
    }).catch(() => {
      set({ alert: { type: 'error', message: 'error' } });
    }).finally(() => {
      set({ loading: false });
      setTimeout(() => set({ alert: undefined }), 300);
    });
  };

  return (
    <app-preselection className={className} {...hostAttrs}>
      {(alert) && (
        <Alert data={alert} _ngcontent-dlabo-preselection="" />
      )}
      <div className="container-fluid mt-3" _ngcontent-dlabo-preselection="">
        <div className="table-responsive" _ngcontent-dlabo-preselection="">
          <table className="table table-align-middle" _ngcontent-dlabo-preselection="">
            <thead _ngcontent-dlabo-preselection="">
              <tr className="table-primary" _ngcontent-dlabo-preselection="">
                <th className="w-20" scope="col" _ngcontent-dlabo-preselection="">
                  Date
                </th>
                <th className="w-20" scope="col" _ngcontent-dlabo-preselection="">
                  Lieu
                </th>
                <th className="w-20" scope="col" _ngcontent-dlabo-preselection="">
                  Heure
                </th>
                <th className="w-20 text-center" scope="col" _ngcontent-dlabo-preselection="">
                  Sujets
                </th>
                <th className="w-20" scope="col" _ngcontent-dlabo-preselection="">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody _ngcontent-dlabo-preselection="">
              {(commissions)?.map((c, i) => (
                <tr key={i} _ngcontent-dlabo-preselection="">
                  <td _ngcontent-dlabo-preselection="">
                    {c.dateCommission}
                  </td>
                  <td _ngcontent-dlabo-preselection="">
                    {c.heure}
                  </td>
                  <td _ngcontent-dlabo-preselection="">
                    {c.lieu}
                  </td>
                  <td _ngcontent-dlabo-preselection="">
                    <ul className="list-group list-group-flush" _ngcontent-dlabo-preselection="">
                      {(c.sujets)?.map((s, i) => (
                        <li key={i} className="sujet-clicked list-group-item" onClick={() => { onClickSujet('mymodal', s) }} _ngcontent-dlabo-preselection="">
                          <div className="row" _ngcontent-dlabo-preselection="">
                            <div className="col-8 text-wrap" _ngcontent-dlabo-preselection="">
                              {s.titre}
                            </div>
                            <div className="col-4 text-wrap" _ngcontent-dlabo-preselection="">
                              <span className="fw-bold" _ngcontent-dlabo-preselection="">
                                {"( de: "}{s.professeur}{" ) "}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="text-center" _ngcontent-dlabo-preselection="">
                    <button className="btn btn-danger me-2 btn-sm my-1" type="button" onClick={() => { open2('mymodal1', c) }} _ngcontent-dlabo-preselection="">
                      <i className="bi bi-bell" _ngcontent-dlabo-preselection=""></i>
                      {" Envoyer Notification "}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {(commissions.length > 0) && (
          <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} _ngcontent-dlabo-preselection="" />
        )}
      </div>
      <NgbModal show={m.modal === 'mymodal'} ariaLabelledBy="modal-basic-title" size="xl" onClose={closeModal} onDismiss={dismissModal}>
      {(modal) => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100 modal-xl" role="document" _ngcontent-dlabo-preselection="">
          <div className="modal-content" _ngcontent-dlabo-preselection="">
            <div className="modal-header" _ngcontent-dlabo-preselection="">
              <h5 className="modal-title" id="exampleModalLongTitle" _ngcontent-dlabo-preselection="">
                {" l'ajout des candidats "}
              </h5>
            </div>
            <div className="modal-body" _ngcontent-dlabo-preselection="">
              <Alert data={alert2} _ngcontent-dlabo-preselection="" />
              <div className="form-group mb-3" _ngcontent-dlabo-preselection="">
                <div className="sujet" _ngcontent-dlabo-preselection="">
                  <div className="col-5 border rounded p-2" _ngcontent-dlabo-preselection="">
                    <h6 _ngcontent-dlabo-preselection="">
                      Candidats postuler
                    </h6>
                    <div className="ex3 mb-2" _ngcontent-dlabo-preselection="">
                      {(candidatsSujet)?.map((s, i) => (
                        <p key={i} className="op" onClick={() => { onCandidatSelect(s) }} style={{
                      display: s.valider ? 'none' : 'block'
                    }} _ngcontent-dlabo-preselection="">
                          {" "}{s.candidat.nom}{" "}{s.candidat.prenom}{" "}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="col-2 d-flex flex-column justify-content-center align-items-center" _ngcontent-dlabo-preselection="">
                    <h6 className="m-3" _ngcontent-dlabo-preselection="">
                      {" ajouter "}
                      <i className="bi bi-arrow-right-circle-fill" _ngcontent-dlabo-preselection=""></i>
                    </h6>
                    <h6 className="m-3" _ngcontent-dlabo-preselection="">
                      <i className="bi bi-arrow-left-circle-fill" _ngcontent-dlabo-preselection=""></i>
                      {" supprimer "}
                    </h6>
                  </div>
                  <div className="col-5 border rounded p-2" _ngcontent-dlabo-preselection="">
                    <h6 _ngcontent-dlabo-preselection="">
                      Candidats sélectionné
                    </h6>
                    <div className="ex3" _ngcontent-dlabo-preselection="">
                      {(candidatsSujet)?.map((s, i) => (
                        <p key={i} className="op" onClick={() => { onCandidatSelect(s) }} style={{
                      display: s.valider ? 'block' : 'none'
                    }} _ngcontent-dlabo-preselection="">
                          {" "}{s.candidat.nom}{" "}{s.candidat.prenom}{" "}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer" _ngcontent-dlabo-preselection="">
                <button className="btn btn-secondary" data-dismiss="modal" onClick={() => { modal.dismiss('Cross click') }} type="button" _ngcontent-dlabo-preselection="">
                  {" annuler "}
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
      )}
      </NgbModal>
      <NgbModal show={m.modal === 'mymodal1'} ariaLabelledBy="modal-basic-title"  onClose={closeModal} onDismiss={dismissModal}>
      {(modal) => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100 modal-l" role="document" _ngcontent-dlabo-preselection="">
          <div className="modal-content" _ngcontent-dlabo-preselection="">
            <div className="modal-header" _ngcontent-dlabo-preselection="">
              <h5 className="modal-title" id="exampleModalLongTitle" _ngcontent-dlabo-preselection="">
                {" Envoie des notification "}
              </h5>
            </div>
            <div className="modal-body" _ngcontent-dlabo-preselection="">
              <div className="form-group mb-3" _ngcontent-dlabo-preselection="">
                <h4 className="text-danger" _ngcontent-dlabo-preselection="">
                  Est ce que vous voulez envoyer les notifications à tous les candidats sélectionnés ?
                </h4>
                <h4 className="text-danger" _ngcontent-dlabo-preselection="">
                  {"Cette action est irréversible. "}
                </h4>
              </div>
              <div className="modal-footer" _ngcontent-dlabo-preselection="">
                <button className="btn btn-secondary" data-dismiss="modal" onClick={() => { modal.dismiss('Cross click') }} type="button" _ngcontent-dlabo-preselection="">
                  {" annuler "}
                </button>
                <button className="btn btn-primary btn-confirmer" type="submit" onClick={() => { modal.close('Save click') }} _ngcontent-dlabo-preselection="">
                  {" confirmer "}
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
      )}
      </NgbModal>
    </app-preselection>
  );
}
