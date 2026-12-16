// Port de src/app/core/scolarite/components/candidats/candidats.component.{ts,html,css} (Angular, CandidatsComponent)
// Sélecteur Angular : app-candidats — élément hôte reproduit ci-dessous.
import { useEffect, useRef, useState } from 'react';
import { API_URL } from '../../../../config/env';
import { fetchScolariteCandidats, updateValider } from '../../../../services/scolarite/operationsService';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../../shared/forms/ngForms';
import NgbModal from '../../../../shared/ngb/NgbModal';
import { ng, ngClass } from '../../../../utils/ng';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function Candidats({ className, ...hostAttrs }) {
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [itemsCount, setItemsCount] = useState(undefined);
  const [candidats, setCandidats] = useState([]);
  const [candidat, setCandidat] = useState({ pathFile: '', sujet: undefined, candidat: undefined, id: 0 });
  const [modal, setModal] = useState(null);
  const str = API_URL;
  const form = useFormGroup(() => new FormGroup({
    remarque: new FormControl('', [Validators.required, Validators.minLength(2)]),
  }));
  const candidatsRef = useRef([]);
  const candidatRef = useRef(candidat);
  const syncCandidats = list => { candidatsRef.current = list; setCandidats(list); };

  // ngOnInit -> getScolariteCandidats()
  useEffect(() => {
    let cancelled = false;
    let timer;
    fetchScolariteCandidats()
      .then(x => {
        if (cancelled) return;
        syncCandidats(x.results);
        setItemsCount(x.count);
        setAlert({ type: 'success', message: 'Bienvenue' });
      })
      .catch(() => {
        if (cancelled) return;
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        if (cancelled) return;
        timer = setTimeout(() => setAlert(undefined), 3000);
      });
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  const onIndexChange = offset => {
    setAlert({ type: 'loading', message: 'loading' });
    fetchScolariteCandidats(offset)
      .then(d => {
        syncCandidats(d.results);
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  // fun(content, c) : double clic sur une ligne -> fenêtre de vérification du dossier (xl)
  const fun = (content, c) => {
    candidatRef.current = c;
    setCandidat(c);
    form.setValue({ remarque: c['remarque'] });
    setModal(content);
  };
  const closeModal = () => setModal(null);

  const maj = valider => {
    setAlert({ type: 'loading', message: 'loading' });
    const corps = { remarque: form.get('remarque').value, valider };
    updateValider(corps, candidatRef.current.id)
      .then(data => {
        const list = [...candidatsRef.current];
        for (let i = 0; i < list.length; i++) {
          if (list[i].id === candidatRef.current.id) {
            list[i] = data;
          }
        }
        syncCandidats(list);
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        form.reset();
        setTimeout(() => setAlert(undefined), 3000);
      });
  };
  const onClickUpdate = () => maj(true);
  const invalider = () => maj(false);

  return (
    <app-candidats className={className} {...hostAttrs}>
      <Alert data={alert} />
      <div className="container-fluid mt-3">
        <h3 className="text-primary mt-3 border border-primary text-center p-3 my-3">
          {" cliquer deux fois sur la ligne pour valider ou invalider le candidat"}
        </h3>
        <div className="table-responsive">
          <table className="table table-align-middle table-striped table-hover">
            <thead>
              <tr className="table-primary">
                <th className="w-7" scope="col">
                  {" CNE "}
                </th>
                <th className="w-15" scope="col">
                  Nom
                </th>
                <th className="w-15" scope="col">
                  Prenom
                </th>
                <th className="w-7" scope="col">
                  Titre Sujet
                </th>
                <th className="w-23" scope="col">
                  Formation Doctorale
                </th>
                <th className="w-23" scope="col">
                  CED
                </th>
                <th className="w-23" scope="col">
                  Labo
                </th>
                <th className="w-23" scope="col">
                  Datre depos dossier
                </th>
                <th className="w-23" scope="col">
                  Remarque
                </th>
                <th className="w-23" scope="col">
                  Valider
                </th>
              </tr>
            </thead>
            <tbody>
              {(candidats)?.map((c, i) => (
                <tr key={i} onDoubleClick={() => { fun('mymodal1', c) }}>
                  <td>
                    {c.candidat.cne}
                  </td>
                  <td>
                    {c.candidat.nom}
                  </td>
                  <td>
                    {c.candidat.prenom}
                  </td>
                  <td>
                    {c.sujet.titre}
                  </td>
                  <td>
                    {ng(c.sujet["formationDoctorale"])}
                  </td>
                  <td>
                    {ng(c.sujet["ced"])}
                  </td>
                  <td>
                    {ng(c.sujet["laboratoire"])}
                  </td>
                  <td>
                    {c["dateDiposeDossier"]}
                  </td>
                  <td>
                    {c["remarque"]}
                  </td>
                  <td className={ngClass(null, c["valider"] ? "text-success" : "text-danger")}>
                    {" "}{c["valider"] ? "valide" : "non valide"}{" "}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {(candidats.length > 0) && (
          <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} />
        )}
      </div>
      <NgbModal show={modal === 'mymodal1'} ariaLabelledBy="modal-basic-title" size="xl" onClose={closeModal} onDismiss={closeModal}>
      {(modal) => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100 modal-xl" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLongTitle">
                valide dossier
              </h5>
            </div>
            <div className="modal-body">
              <div className="row">
                <section className="bg-white container-fluid">
                  <div className="container py-5">
                    <div className="row">
                      <div className="col-lg-4">
                        <div className="card mb-4">
                          <div className="bg-light"></div>
                          <div className="card-body text-center img">
                            <img className="img-fluid" src={candidat.candidat['photo']
                              ? str + candidat.candidat['photo']
                              : '/assets/images/unknown_pic.jpg'} alt="avatar" />
                            <h5 className="my-3">
                              {" "}{candidat.candidat.prenom}{" "}{candidat.candidat.nom}{" "}
                            </h5>
                            <p className="mb-3">
                              {candidat.candidat.cne}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-8">
                        <div className="card mb-4">
                          <div className="card-body">
                            <h3 className="mb-2">
                              Information
                            </h3>
                            <div className="row">
                              <div className="col-lg-12">
                                <div className="row">
                                  <div className="col-sm-3">
                                    <p className="mb-0">
                                      Titre Sujet
                                    </p>
                                  </div>
                                  <div className="col-sm-9">
                                    <p className="text-muted mb-0">
                                      {" "}{candidat.sujet.titre}{" "}
                                    </p>
                                  </div>
                                </div>
                                <hr />
                                <div className="row">
                                  <div className="col-sm-4">
                                    <p className="mb-0">
                                      Formation Doctorale
                                    </p>
                                  </div>
                                  <div className="col-sm-8">
                                    <p className="text-muted mb-0">
                                      {" "}{ng(candidat.sujet["formationDoctorale"])}{" "}
                                    </p>
                                  </div>
                                </div>
                                <hr />
                                <div className="row">
                                  <div className="col-sm-4">
                                    <p className="mb-0">
                                      ced
                                    </p>
                                  </div>
                                  <div className="col-sm-8">
                                    <p className="text-muted mb-0">
                                      {" "}{ng(candidat.sujet["ced"])}{" "}
                                    </p>
                                  </div>
                                </div>
                                <hr />
                                <div className="row">
                                  <div className="col-sm-4">
                                    <p className="mb-0">
                                      laboratoire
                                    </p>
                                  </div>
                                  <div className="col-sm-8">
                                    <p className="text-muted mb-0">
                                      {" "}{ng(candidat.sujet["laboratoire"])}{" "}
                                    </p>
                                  </div>
                                </div>
                                <hr />
                                <div className="row">
                                  <div className="col-sm-4">
                                    <p className="mb-0">
                                      Datre depos dossier
                                    </p>
                                  </div>
                                  <div className="col-sm-8">
                                    <p className="text-muted mb-0">
                                      {" "}{candidat["dateDiposeDossier"]}{" "}
                                    </p>
                                  </div>
                                </div>
                                <hr />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
              <form onSubmit={($event) => { $event.preventDefault(); onClickUpdate() }} noValidate>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-textarea">
                    Remarque
                  </label>
                  <input className="form-control" maxLength="100" placeholder="dossier complet ou incomplet ...." id="my-textarea" name="" rows="2" {...form.bind("remarque", { maxLength: 100 })} />
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" data-dismiss="modal" onClick={() => { modal.dismiss('Cross click') }} type="button">
                    {" annuler "}
                  </button>
                  <button className="btn btn-danger btn-confirmer" type="button" onClick={() => { modal.close('Save click'); invalider(); }} disabled={form.invalid}>
                    {" invalider "}
                  </button>
                  <button className="btn btn-primary btn-confirmer" type="submit" onClick={() => { modal.close('Save click') }} disabled={form.invalid}>
                    {" valider "}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </>
      )}
      </NgbModal>
    </app-candidats>
  );
}
