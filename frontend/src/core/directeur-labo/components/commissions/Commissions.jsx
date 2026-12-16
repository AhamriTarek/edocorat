// Port de src/app/core/directeur-labo/components/commissions/commissions.component.{ts,html,css} (Angular, CommissionsComponent)
// Sélecteur Angular : app-commissions — élément hôte reproduit ci-dessous.
import './Commissions.css';
import Alert from '../../../../shared/components/alert/Alert';
import { useEffect } from 'react';
import { addCommission, deleteCommission, getCommissions, getProfesseurs, getSujetsLabo, updateSujet } from '../../../../services/labo/operationsService';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../../shared/forms/ngForms';
import { useModel } from '../../../../shared/hooks/useModel';
import NgbModal from '../../../../shared/ngb/NgbModal';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';
import SujetTree from '../sujet-tree/SujetTree';

export default function Commissions({ className, ...hostAttrs }) {
  // « composant » modifiable : mêmes propriétés que CommissionsComponent (modifiées sur place)
  const [m, detectChanges] = useModel(() => ({
    alert: { type: 'loading', message: 'loading' }, loading: true, itemsCount: undefined, itemsCountSujets: undefined, itemsCountProfs: undefined,
    commissions: [], commission: { id: 0, dateCommission: '', heure: '', valider: false, lieu: '', labo: 0, participants: [], sujets: [] },
    sujets: [], professeurs: [], selectedSujets: [], selectedSujetsIds: [], selectedProfs: [], sujets_ids: [], professeurs_ids: [],
    labo_id: undefined, processedSujetData: new Map(), modal: null,
  }));
  const form = useFormGroup(() => new FormGroup({
    date: new FormControl('', [Validators.required]),
    heure: new FormControl('', [Validators.required]),
    lieu: new FormControl('', [Validators.required, Validators.minLength(2)]),
    sujets: new FormControl(''),
    professeurs: new FormControl(''),
  }));
  const { alert, loading, itemsCount, itemsCountSujets, itemsCountProfs, commissions, sujets, professeurs,
    selectedSujets, selectedSujetsIds, selectedProfs, processedSujetData } = m;
  const set = patch => { Object.assign(m, patch); detectChanges(); };
  const clearAlertLater = ms => setTimeout(() => set({ alert: undefined }), ms);

  const processSujets = list => {
    m.processedSujetData.clear();
    list.forEach(sujet => {
      const key = sujet.professeur.nom + ' ' + sujet.professeur.prenom;
      if (!m.processedSujetData.has(key)) {
        m.processedSujetData.set(key, []);
      }
      m.processedSujetData.get(key).push(sujet);
    });
  };
  const loadSujetsLabo = () => getSujetsLabo().then(data => {
    m.sujets = data.results;
    m.labo_id = data.results[0].laboratoire.id;
    m.itemsCountSujets = data.count;
    processSujets(data.results);
    detectChanges();
    return data;
  });
  const loadCommissions = () => getCommissions().then(data => {
    m.loading = false;
    m.commissions = data.results;
    m.itemsCount = data.count;
    detectChanges();
    return data;
  });
  const loadProfesseurs = () => getProfesseurs().then(data => {
    m.loading = false;
    m.professeurs = data.results;
    m.itemsCountProfs = data.count;
    detectChanges();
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
      clearAlertLater(3000);
    });
  }, []); // eslint-disable-line

  // open(content) : charge les sujets et les professeurs puis ouvre la fenêtre (xl)
  const open = content => {
    set({ sujets: [], selectedProfs: [], professeurs: [], professeurs_ids: [], loading: true, alert: { type: 'loading', message: 'loading' } });
    if (content === 'mymodal') {
      set({ selectedSujets: [] });
      form.reset();
    }
    Promise.all([loadSujetsLabo(), loadProfesseurs()]).then(() => {
      set({ modal: content });
    }).catch(() => {
      set({ alert: { type: 'error', message: 'error' } });
    }).finally(() => {
      set({ loading: false });
      clearAlertLater(1000);
    });
  };
  const closeModal = () => set({ modal: null });
  // getDismissReason() vide selectedSujetsIds (seulement à la fermeture par annulation / Échap / fond)
  const dismissModal = () => { m.selectedSujetsIds.splice(0, m.selectedSujetsIds.length); set({ modal: null }); };

  const fun = (content, c) => {
    set({ selectedSujets: [], commission: c });
    form.reset();
    form.setValue({ date: c.dateCommission, heure: c.heure, lieu: c.lieu, sujets: '', professeurs: '' });
    c.sujets.forEach(element => {
      m.selectedSujets.push(element);
    });
    open(content);
  };

  const onSujetSelect = sujet => {
    m.selectedSujets.push(sujet);
    m.selectedSujetsIds.push(sujet.id);
    detectChanges();
  };
  const onSujetDeSelect = sujet => {
    for (let i = 0; i < m.selectedSujetsIds.length; i++) {
      if (m.selectedSujetsIds[i] === sujet.id) {
        m.selectedSujetsIds.splice(i, 1);
      }
    }
    for (let i = 0; i < m.selectedSujets.length; i++) {
      if (m.selectedSujets[i].id === sujet.id) {
        m.selectedSujets.splice(i, 1);
      }
    }
    detectChanges();
  };
  const onProfesseurSelect = item => {
    m.selectedProfs.push(item);
    for (let i = 0; i < m.professeurs.length; i++) {
      if (m.professeurs[i] === item) {
        m.professeurs.splice(i, 1);
      }
    }
    detectChanges();
  };
  const onProfesseurDeSelect = item => {
    m.professeurs.push(item);
    for (let i = 0; i < m.selectedProfs.length; i++) {
      if (m.selectedProfs[i] === item) {
        m.selectedProfs.splice(i, 1);
      }
    }
    detectChanges();
  };

  const corps = () => ({
    dateCommission: form.get('date').value,
    heure: form.get('heure').value,
    lieu: form.get('lieu').value,
    professeurs: m.professeurs_ids,
    sujets_ids: m.sujets_ids,
    labo: m.labo_id,
  });

  const onClickSubmit = () => {
    m.selectedSujetsIds.splice(0, m.selectedSujetsIds.length);
    m.selectedSujets.forEach(e => { m.sujets_ids.push(e.id); });
    m.selectedProfs.forEach(e => { m.professeurs_ids.push(e.id); });
    const comm = corps();
    addCommission(comm).then(data => {
      m.commissions.push(data);
      set({ loading: false, alert: { type: 'success', message: 'ajouter avec succès' } });
    }).catch(() => {
      set({ alert: { type: 'error', message: "error lors de l'ajout" } });
    }).finally(() => {
      form.reset();
      clearAlertLater(3000);
    });
  };

  const onClickDelete = c => {
    set({ loading: true, alert: { type: 'loading', message: 'loading' } });
    deleteCommission(c).then(() => {
      for (let i = 0; i < m.commissions.length; i++) {
        if (m.commissions[i].id === c.id) {
          m.commissions.splice(i, 1);
        }
      }
      set({ loading: false, alert: { type: 'success', message: 'supprimer avec succès' } });
    }).catch(() => {
      set({ alert: { type: 'error', message: 'error lors de la suppression' } });
    }).finally(() => {
      clearAlertLater(3000);
    });
  };

  const onClickUpdate = () => {
    m.selectedSujets.forEach(e => { m.sujets_ids.push(e.id); });
    m.selectedProfs.forEach(e => { m.professeurs_ids.push(e.id); });
    const comm = corps();
    updateSujet(comm, m.commission.id).then(data => {
      for (let i = 0; i < m.commissions.length; i++) {
        if (m.commissions[i].id === m.commission.id) {
          m.commissions[i] = data;
        }
      }
      set({ loading: false, alert: { type: 'success', message: 'modifier avec succès' } });
    }).catch(() => {
      set({ alert: { type: 'error', message: 'error lors du modification' } });
    }).finally(() => {
      form.reset();
      clearAlertLater(3000);
    });
  };

  const onIndexChange = offset => {
    if (m.loading) return;
    set({ loading: true });
    getCommissions(offset).then(d => { set({ commissions: d.results }); }).finally(() => set({ loading: false }));
  };
  const onIndexChangeSujets = offset => {
    if (m.loading) return;
    set({ loading: true });
    getSujetsLabo(offset).then(d => { m.sujets = d.results; processSujets(d.results); detectChanges(); }).finally(() => set({ loading: false }));
  };
  const onIndexChangeProfs = offset => {
    if (m.loading) return;
    set({ loading: true });
    getProfesseurs(offset).then(d => { set({ professeurs: d.results }); }).finally(() => set({ loading: false }));
  };

  return (
    <app-commissions className={className} {...hostAttrs}>
      {(alert) && (
        <Alert data={alert} _ngcontent-dlabo-commissions="" />
      )}
      {(loading) && (
        <Alert data={alert} _ngcontent-dlabo-commissions="" />
      )}
      <div className="container-fluid mt-3" _ngcontent-dlabo-commissions="">
        <div className="row mb-3" _ngcontent-dlabo-commissions="">
          <div className="col-6 m-start" _ngcontent-dlabo-commissions="">
            <button className="btn btn-primary btn-sm" type="button" onClick={() => { open('mymodal') }} _ngcontent-dlabo-commissions="">
              <i className="bi bi-plus-square-dotted" _ngcontent-dlabo-commissions=""></i>
              {" ajouter une commission "}
            </button>
          </div>
          <div className="col-6 m-start" _ngcontent-dlabo-commissions="">
            <p className="text-danger" _ngcontent-dlabo-commissions="">
              {"Si le sujet choisi n'a pas apparu dans la commission donc aucun candidat a postulé à ce sujet"}
            </p>
          </div>
        </div>
        <div className="table-responsive" _ngcontent-dlabo-commissions="">
          <table className="table table-align-middle" _ngcontent-dlabo-commissions="">
            <thead _ngcontent-dlabo-commissions="">
              <tr className="table-primary" _ngcontent-dlabo-commissions="">
                <th className="w-7" scope="col" _ngcontent-dlabo-commissions="">
                  Date
                </th>
                <th className="w-23" scope="col" _ngcontent-dlabo-commissions="">
                  Lieu
                </th>
                <th className="w-7" scope="col" _ngcontent-dlabo-commissions="">
                  Heure
                </th>
                <th className="w-23" scope="col" _ngcontent-dlabo-commissions="">
                  Membres
                </th>
                <th className="w-23" scope="col" _ngcontent-dlabo-commissions="">
                  Sujets
                </th>
                <th className="w-23" scope="col" _ngcontent-dlabo-commissions="">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody _ngcontent-dlabo-commissions="">
              {(commissions)?.map((c, i) => (
                <tr key={i} _ngcontent-dlabo-commissions="">
                  <td _ngcontent-dlabo-commissions="">
                    {c.dateCommission}
                  </td>
                  <td _ngcontent-dlabo-commissions="">
                    {c.heure}
                  </td>
                  <td _ngcontent-dlabo-commissions="">
                    {c.lieu}
                  </td>
                  <td _ngcontent-dlabo-commissions="">
                    <ul _ngcontent-dlabo-commissions="">
                      {(c.participants)?.map((p, i) => (
                        <li key={i} _ngcontent-dlabo-commissions="">
                          {" "}{p.nom}{" "}{p.prenom}{" "}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td _ngcontent-dlabo-commissions="">
                    <ul _ngcontent-dlabo-commissions="">
                      {(c.sujets)?.map((s, i) => (
                        <li key={i} _ngcontent-dlabo-commissions="">
                          {" "}{s.titre}{" "}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td _ngcontent-dlabo-commissions="">
                    <button className="btn btn-primary me-2 btn-sm my-1" type="button" onClick={() => { fun('mymodal1', c) }} _ngcontent-dlabo-commissions="">
                      <i className="bi bi-pencil-square" _ngcontent-dlabo-commissions=""></i>
                      {" modifier "}
                    </button>
                    <button className="btn btn-danger btn-sm my-1" type="button" onClick={() => { onClickDelete(c) }} _ngcontent-dlabo-commissions="">
                      <i className="bi bi-x-lg" _ngcontent-dlabo-commissions=""></i>
                      {" supprimer "}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {(commissions.length > 0) && (
          <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} _ngcontent-dlabo-commissions="" />
        )}
      </div>
      <NgbModal show={m.modal === 'mymodal'} ariaLabelledBy="modal-basic-title" size="xl" onClose={closeModal} onDismiss={dismissModal}>
      {(modal) => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100 modal-xl" role="document" _ngcontent-dlabo-commissions="">
          <div className="modal-content" _ngcontent-dlabo-commissions="">
            <div className="modal-header" _ngcontent-dlabo-commissions="">
              <h5 className="modal-title" id="exampleModalLongTitle" _ngcontent-dlabo-commissions="">
                {" l'ajout du commission "}
              </h5>
            </div>
            <div className="modal-body" _ngcontent-dlabo-commissions="">
              <form onSubmit={($event) => { $event.preventDefault(); onClickSubmit() }} noValidate _ngcontent-dlabo-commissions="">
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="date" _ngcontent-dlabo-commissions="">
                    Date
                  </label>
                  <input className="form-control" type="date" id="date" {...form.bind("date", { type: "date" })} _ngcontent-dlabo-commissions="" />
                </div>
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="lieu" _ngcontent-dlabo-commissions="">
                    Lieu
                  </label>
                  <input className="form-control" type="text" id="lieu" {...form.bind("lieu", { type: "text" })} _ngcontent-dlabo-commissions="" />
                </div>
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="heure" _ngcontent-dlabo-commissions="">
                    Heure
                  </label>
                  <input className="form-control" type="time" id="heure" {...form.bind("heure", { type: "time" })} _ngcontent-dlabo-commissions="" />
                </div>
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="sujets" _ngcontent-dlabo-commissions="">
                    Sujets
                  </label>
                  <div className="sujet" _ngcontent-dlabo-commissions="">
                    <div className="col-5 border rounded p-2" _ngcontent-dlabo-commissions="">
                      <h6 _ngcontent-dlabo-commissions="">
                        Sujets
                      </h6>
                      <div className="ex3 mb-2 position-relative" _ngcontent-dlabo-commissions="">
                        {[...processedSujetData.keys()].map((key, i) => (
                          <SujetTree key={i} profNom={key} sujets={processedSujetData.get(key)} selectedSujetsIds={selectedSujetsIds} sujetClicked={($event) => { onSujetSelect($event) }} _ngcontent-dlabo-commissions="" />
                        ))}
                      </div>
                      {(sujets.length > 0) && (
                        <Offsetpagination itemsCount={itemsCountSujets} itemsPerPage={50} indexChange={($event) => { onIndexChangeSujets($event) }} _ngcontent-dlabo-commissions="" />
                      )}
                    </div>
                    <div className="col-2 d-flex flex-column justify-content-center align-items-center" _ngcontent-dlabo-commissions="">
                      <h6 className="m-3" _ngcontent-dlabo-commissions="">
                        {" ajouter "}
                        <i className="bi bi-arrow-right-circle-fill" _ngcontent-dlabo-commissions=""></i>
                      </h6>
                      <h6 className="m-3" _ngcontent-dlabo-commissions="">
                        <i className="bi bi-arrow-left-circle-fill" _ngcontent-dlabo-commissions=""></i>
                        {" supprimer "}
                      </h6>
                    </div>
                    <div className="col-5 border rounded p-2" _ngcontent-dlabo-commissions="">
                      <h6 _ngcontent-dlabo-commissions="">
                        Sujets sélectionnés
                      </h6>
                      <div className="ex3" _ngcontent-dlabo-commissions="">
                        {(selectedSujets)?.map((o, i) => (
                          <p key={i} className="op" onClick={() => { onSujetDeSelect(o) }} _ngcontent-dlabo-commissions="">
                            {" "}{o.titre}{" "}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="sujets" _ngcontent-dlabo-commissions="">
                    Professeurs
                  </label>
                  <div className="sujet" _ngcontent-dlabo-commissions="">
                    <div className="col-5 border rounded p-2" _ngcontent-dlabo-commissions="">
                      <h6 _ngcontent-dlabo-commissions="">
                        Professeurs
                      </h6>
                      <div className="ex3 mb-2" _ngcontent-dlabo-commissions="">
                        {(professeurs)?.map((s, i) => (
                          <p key={i} className="op" onClick={() => { onProfesseurSelect(s) }} _ngcontent-dlabo-commissions="">
                            {" "}{s.nom}{" "}{s.prenom}{" "}
                          </p>
                        ))}
                      </div>
                      {(professeurs.length > 0) && (
                        <Offsetpagination itemsCount={itemsCountProfs} itemsPerPage={50} indexChange={($event) => { onIndexChangeProfs($event) }} _ngcontent-dlabo-commissions="" />
                      )}
                    </div>
                    <div className="col-2 d-flex flex-column justify-content-center align-items-center" _ngcontent-dlabo-commissions="">
                      <h6 className="m-3" _ngcontent-dlabo-commissions="">
                        {" ajouter "}
                        <i className="bi bi-arrow-right-circle-fill" _ngcontent-dlabo-commissions=""></i>
                      </h6>
                      <h6 className="m-3" _ngcontent-dlabo-commissions="">
                        <i className="bi bi-arrow-left-circle-fill" _ngcontent-dlabo-commissions=""></i>
                        {" supprimer "}
                      </h6>
                    </div>
                    <div className="col-5 border rounded p-2" _ngcontent-dlabo-commissions="">
                      <h6 _ngcontent-dlabo-commissions="">
                        Membres
                      </h6>
                      <div className="ex3" _ngcontent-dlabo-commissions="">
                        {(selectedProfs)?.map((o, i) => (
                          <p key={i} className="op" onClick={() => { onProfesseurDeSelect(o) }} _ngcontent-dlabo-commissions="">
                            {" "}{o.nom}{" "}{o.prenom}{" "}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer" _ngcontent-dlabo-commissions="">
                  <button className="btn btn-secondary" data-dismiss="modal" onClick={() => { modal.dismiss('Cross click') }} type="button" _ngcontent-dlabo-commissions="">
                    {" annuler "}
                  </button>
                  <button className="btn btn-primary btn-confirmer" type="submit" onClick={() => { modal.close('Save click') }} disabled={form.invalid ||
                  selectedSujets.length == 0 ||
                  selectedProfs.length == 0} _ngcontent-dlabo-commissions="">
                    {" confirmer "}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </>
      )}
      </NgbModal>
      <NgbModal show={m.modal === 'mymodal1'} ariaLabelledBy="modal-basic-title" size="xl" onClose={closeModal} onDismiss={dismissModal}>
      {(modal) => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100 modal-xl" role="document" _ngcontent-dlabo-commissions="">
          <div className="modal-content" _ngcontent-dlabo-commissions="">
            <div className="modal-header" _ngcontent-dlabo-commissions="">
              <h5 className="modal-title" id="exampleModalLongTitle" _ngcontent-dlabo-commissions="">
                {" Modifier commission "}
              </h5>
            </div>
            <div className="modal-body" _ngcontent-dlabo-commissions="">
              <form onSubmit={($event) => { $event.preventDefault(); onClickUpdate() }} noValidate _ngcontent-dlabo-commissions="">
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="date" _ngcontent-dlabo-commissions="">
                    Date
                  </label>
                  <input className="form-control" type="date" id="date" {...form.bind("date", { type: "date" })} _ngcontent-dlabo-commissions="" />
                </div>
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="lieu" _ngcontent-dlabo-commissions="">
                    Lieu
                  </label>
                  <input className="form-control" type="text" id="lieu" {...form.bind("lieu", { type: "text" })} _ngcontent-dlabo-commissions="" />
                </div>
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="heure" _ngcontent-dlabo-commissions="">
                    Heure
                  </label>
                  <input className="form-control" type="time" id="heure" {...form.bind("heure", { type: "time" })} _ngcontent-dlabo-commissions="" />
                </div>
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="sujets" _ngcontent-dlabo-commissions="">
                    Sujets
                  </label>
                  {/* <div class="row"> <div class="w-100"> <div class="row"> <div class="col-8 col-sm-6"> <select class="form-select w-100" multiple size="10" aria-label="multiple select example" > <option (click)="onSujetSelect(s)" *ngFor="let s of sujets" > {{ s.titre }} </option> </select> </div> <div class="col-8 col-sm-6"> <select class="form-select w-100" multiple size="10" aria-label="multiple select example" id="sujets" formControlName="sujets" > <option *ngFor="let o of selectedSujets" (click)="onSujetDeSelect(o)" > {{ o.titre }} </option> </select> </div> </div> </div> </div> */}
                  <div className="sujet" _ngcontent-dlabo-commissions="">
                    <div className="col-5 border rounded p-2" _ngcontent-dlabo-commissions="">
                      <h6 _ngcontent-dlabo-commissions="">
                        Sujets
                      </h6>
                      {/* <div class="ex3 mb-2"> <p (click)="onSujetSelect(s)" *ngFor="let s of sujets" class="op" > {{ s.titre }} </p> </div> */}
                      <div className="ex3 mb-2 position-relative" _ngcontent-dlabo-commissions="">
                        {[...processedSujetData.keys()].map((key, i) => (
                          <SujetTree key={i} profNom={key} sujets={processedSujetData.get(key)} selectedSujetsIds={selectedSujetsIds} sujetClicked={($event) => { onSujetSelect($event) }} _ngcontent-dlabo-commissions="" />
                        ))}
                      </div>
                      {(sujets.length > 0) && (
                        <Offsetpagination itemsCount={itemsCountSujets} itemsPerPage={50} indexChange={($event) => { onIndexChangeSujets($event) }} _ngcontent-dlabo-commissions="" />
                      )}
                    </div>
                    <div className="col-2 d-flex flex-column justify-content-center align-items-center" _ngcontent-dlabo-commissions="">
                      <h6 className="m-3" _ngcontent-dlabo-commissions="">
                        {" ajouter "}
                        <i className="bi bi-arrow-right-circle-fill" _ngcontent-dlabo-commissions=""></i>
                      </h6>
                      <h6 className="m-3" _ngcontent-dlabo-commissions="">
                        <i className="bi bi-arrow-left-circle-fill" _ngcontent-dlabo-commissions=""></i>
                        {" supprimer "}
                      </h6>
                    </div>
                    <div className="col-5 border rounded p-2" _ngcontent-dlabo-commissions="">
                      <h6 _ngcontent-dlabo-commissions="">
                        Sujets sélectionnés
                      </h6>
                      <div className="ex3" _ngcontent-dlabo-commissions="">
                        {(selectedSujets)?.map((o, i) => (
                          <p key={i} className="op" onClick={() => { onSujetDeSelect(o) }} _ngcontent-dlabo-commissions="">
                            {" "}{o.titre}{" "}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group mb-3" _ngcontent-dlabo-commissions="">
                  <label className="mb-3" htmlFor="sujets" _ngcontent-dlabo-commissions="">
                    Professeurs
                  </label>
                  <div className="sujet" _ngcontent-dlabo-commissions="">
                    <div className="col-5 border rounded p-2" _ngcontent-dlabo-commissions="">
                      <h6 _ngcontent-dlabo-commissions="">
                        Professeurs
                      </h6>
                      <div className="ex3 mb-2" _ngcontent-dlabo-commissions="">
                        {(professeurs)?.map((s, i) => (
                          <p key={i} className="op" onClick={() => { onProfesseurSelect(s) }} _ngcontent-dlabo-commissions="">
                            {" "}{s.nom}{" "}{s.prenom}{" "}
                          </p>
                        ))}
                      </div>
                      {(professeurs.length > 0) && (
                        <Offsetpagination itemsCount={itemsCountProfs} itemsPerPage={50} indexChange={($event) => { onIndexChangeProfs($event) }} _ngcontent-dlabo-commissions="" />
                      )}
                    </div>
                    <div className="col-2 d-flex flex-column justify-content-center align-items-center" _ngcontent-dlabo-commissions="">
                      <h6 className="m-3" _ngcontent-dlabo-commissions="">
                        {" ajouter "}
                        <i className="bi bi-arrow-right-circle-fill" _ngcontent-dlabo-commissions=""></i>
                      </h6>
                      <h6 className="m-3" _ngcontent-dlabo-commissions="">
                        <i className="bi bi-arrow-left-circle-fill" _ngcontent-dlabo-commissions=""></i>
                        {" supprimer "}
                      </h6>
                    </div>
                    <div className="col-5 border rounded p-2" _ngcontent-dlabo-commissions="">
                      <h6 _ngcontent-dlabo-commissions="">
                        Membres
                      </h6>
                      <div className="ex3" _ngcontent-dlabo-commissions="">
                        {(selectedProfs)?.map((o, i) => (
                          <p key={i} className="op" onClick={() => { onProfesseurDeSelect(o) }} _ngcontent-dlabo-commissions="">
                            {" "}{o.nom}{" "}{o.prenom}{" "}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer" _ngcontent-dlabo-commissions="">
                  <button className="btn btn-secondary" data-dismiss="modal" onClick={() => { modal.dismiss('Cross click') }} type="button" _ngcontent-dlabo-commissions="">
                    {" annuler "}
                  </button>
                  <button className="btn btn-primary btn-confirmer" type="submit" onClick={() => { modal.close('Save click') }} disabled={form.invalid ||
                  selectedSujets.length == 0 ||
                  selectedProfs.length == 0} _ngcontent-dlabo-commissions="">
                    {" confirmer "}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </>
      )}
      </NgbModal>
    </app-commissions>
  );
}
