// Port de src/app/core/professeur/components/prof-sujet/prof-sujet.component.{ts,html,css} (Angular, ProfSujetComponent)
// Sélecteur Angular : [app-prof-sujet] — élément hôte reproduit ci-dessous.
import { useEffect, useRef, useState } from 'react';
import { saveBlob } from '../../../../services/mediaDownload';
import { getPv, addSujet, deleteSujet, getFormationDoctorales, getProfesseurs, getSujets, updateSujet } from '../../../../services/professeur/operationsService';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../../shared/forms/ngForms';
import NgbModal from '../../../../shared/ngb/NgbModal';
import { ng } from '../../../../utils/ng';
import Alert from '../../../../shared/components/alert/Alert';

export default function ProfSujet({ as: Host = 'div', className, ...hostAttrs }) {
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [loading, setLoading] = useState(true);
  const [sujets, setSujets] = useState([]);
  const [professeurs, setProfesseurs] = useState([]);
  const [formationDoctorales, setFormationDoctorales] = useState([]);
  const [modal, setModal] = useState(null); // null | 'mymodal' (ajout) | 'mymodal1' (modification)
  const sujet2Ref = useRef(undefined);
  const sujetsRef = useRef([]);
  const syncSujets = list => { sujetsRef.current = list; setSujets(list); };
  const form = useFormGroup(() => new FormGroup({
    titre: new FormControl('', [Validators.required, Validators.minLength(2)]),
    description: new FormControl('', [Validators.required, Validators.minLength(2)]),
    coDirecteur: new FormControl(''),
    formationDoctorale: new FormControl('', [Validators.required]),
  }));

  // ngOnInit
  useEffect(() => {
    let cancelled = false;
    let timer;
    Promise.all([
      getFormationDoctorales().then(data => { if (!cancelled) setFormationDoctorales(data.results); return data; }),
      getProfesseurs().then(data => { if (!cancelled) setProfesseurs(data.results); return data; }),
      getSujets().then(data => { if (!cancelled) syncSujets(data.results); return data; }),
    ])
      .then(() => {
        if (cancelled) return;
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        if (cancelled) return;
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
        timer = setTimeout(() => setAlert(undefined), 3000);
      });
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  // Ajout demandé par la spécification : télécharger le PV (PDF) du sujet
  const telechargerPv = s => {
    setAlert({ type: 'loading', message: 'loading' });
    getPv(s.id)
      .then(blob => { saveBlob(blob, 'PV_sujet_' + s.id + '.pdf'); setAlert({ type: 'success', message: 'PV téléchargé' }); })
      .catch(() => setAlert({ type: 'error', message: 'error lors du téléchargement du PV' }))
      .finally(() => setTimeout(() => setAlert(undefined), 3000));
  };

  // fun(content, s) : ouvre la fenêtre de modification
  const fun = (content, s) => {
    sujet2Ref.current = s;
    form.setValue({
      titre: s.titre,
      description: s.description,
      coDirecteur: null,
      formationDoctorale: null,
    });
    open(content);
  };
  // open(content) : le formulaire est vidé à l'ouverture de la fenêtre d'ajout (#mymodal)
  const open = content => {
    if (content === 'mymodal') {
      form.reset();
    }
    setModal(content);
  };
  const closeModal = () => setModal(null);

  const corps = () => {
    const sujet = form.value;
    const body = {
      formationDoctoraleId: sujet.formationDoctorale,
      titre: sujet.titre,
      description: sujet.description,
    };
    if (sujet.coDirecteur !== null) {
      body['coDirecteurId'] = sujet.coDirecteur;
    }
    return body;
  };

  const onClickSubmit = () => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    const sujet = corps();
    addSujet(sujet)
      .then(data => {
        setLoading(false);
        setAlert({ type: 'success', message: 'ajouter avec succès' });
        syncSujets([...sujetsRef.current, data]);
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        form.reset();
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const onClickDelete = s => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    deleteSujet(s)
      .then(() => {
        setLoading(false);
        const list = [...sujetsRef.current];
        for (let i = 0; i < list.length; i++) {
          if (list[i].id === s.id) {
            list.splice(i, 1);
          }
        }
        syncSujets(list);
        setAlert({ type: 'success', message: 'supprimer avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error lors de la suppression' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const onClickUpdate = () => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    const sujet = corps();
    updateSujet(sujet, sujet2Ref.current.id)
      .then(data => {
        setLoading(false);
        const list = [...sujetsRef.current];
        for (let i = 0; i < list.length; i++) {
          if (list[i].id === sujet2Ref.current.id) {
            list[i] = data;
          }
        }
        syncSujets(list);
        setAlert({ type: 'success', message: 'modifier avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error lors de la modification' });
      })
      .finally(() => {
        form.reset();
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  return (
    <Host app-prof-sujet="" className={className} {...hostAttrs}>
      {(alert) && (
        <Alert data={alert} />
      )}
      {(loading) && (
        <Alert data={alert} />
      )}
      <div className="container-fluid mt-3">
        <div className="row mb-3">
          <div className="col-6 m-start">
            <button className="btn btn-primary btn-sm" type="button" onClick={() => { open('mymodal') }}>
              <i className="bi bi-plus-square-dotted"></i>
              {" ajouter un sujet "}
            </button>
          </div>
        </div>
        <div className="table-responsive">
          <table className="table table-align-middle table-sm">
            <thead>
              <tr className="table-primary">
                <th className="w-7" scope="col">
                  Titre Sujet
                </th>
                <th className="w-23" scope="col">
                  Description
                </th>
                <th className="w-7" scope="col">
                  co-directeur
                </th>
                <th className="w-23" scope="col">
                  Formation Doctorale
                </th>
                <th className="23" scope="col">
                  action
                </th>
              </tr>
            </thead>
            <tbody>
              {(sujets)?.map((s, i) => (
                <tr key={i}>
                  <td>
                    {s.titre}
                  </td>
                  <td>
                    {s?.description}
                  </td>
                  <td>
                    {s.coDirecteur?.nom}{" "}{s.coDirecteur?.prenom}
                  </td>
                  <td>
                    {s.formationDoctorale?.titre}
                  </td>
                  <td>
                    <button className="btn btn-primary me-2 btn-sm my-1" type="button" onClick={() => { fun('mymodal1', s) }}>
                      <i className="bi bi-pencil-square"></i>
                      {" modifier "}
                    </button>
                    <button className="btn btn-secondary me-2 btn-sm my-1" type="button" onClick={() => { telechargerPv(s) }}>
                      <i className="bi bi-file-earmark-pdf"></i>
                      {" PV "}
                    </button>
                    <button className="btn btn-danger btn-sm my-1" type="button" onClick={() => { onClickDelete(s) }}>
                      <i className="bi bi-x-lg"></i>
                      {" supprimer "}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* -modal */}
      <NgbModal show={modal === 'mymodal'} ariaLabelledBy="modal-basic-title" onClose={closeModal} onDismiss={closeModal}>
      {modal => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLongTitle">
                {"l'ajout du sujet"}
              </h5>
            </div>
            <div className="modal-body">
              <form onSubmit={($event) => { $event.preventDefault(); onClickSubmit() }} noValidate>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-textarea">
                    Titre
                  </label>
                  <textarea className="form-control" maxLength="512" placeholder="Max. 512 caractères" id="my-textarea" name="" rows="3" {...form.bind("titre", { maxLength: 512 })}></textarea>
                </div>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-textarea">
                    Description
                  </label>
                  <textarea className="form-control" maxLength="512" placeholder="Max. 2048 caractères" id="my-textarea" name="" rows="3" {...form.bind("description", { maxLength: 512 })}></textarea>
                </div>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-select">
                    co-directeur
                  </label>
                  <select className="form-select" id="my-select" name="" {...form.bind("coDirecteur", { select: true })}>
                    {(professeurs)?.map((p, i) => (
                      <option key={i} value={`${ng(p.id)}`}>
                        {" "}{p.nom}{" "}{p.prenom}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="mb-3" htmlFor="my-select">
                    Formation Doctorale
                  </label>
                  <select className="form-select" id="my-select" name="" {...form.bind("formationDoctorale", { select: true })}>
                    {(formationDoctorales)?.map((f, i) => (
                      <option key={i} value={f.id}>
                        {" "}{f.titre}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" data-dismiss="modal" onClick={() => { modal.dismiss('Cross click') }} type="button">
                    {" annuler "}
                  </button>
                  <button className="btn btn-primary btn-confirmer" type="submit" onClick={() => { modal.close('Save click') }} disabled={form.invalid}>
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
      <NgbModal show={modal === 'mymodal1'} ariaLabelledBy="modal-basic-title" onClose={closeModal} onDismiss={closeModal}>
      {modal => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLongTitle">
                {" Modifier du sujet "}
              </h5>
            </div>
            <div className="modal-body">
              <form onSubmit={($event) => { $event.preventDefault(); onClickUpdate() }} noValidate>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-textarea">
                    Titre
                  </label>
                  <textarea className="form-control" maxLength="512" placeholder="Max. 512 caractères" id="my-textarea" name="" rows="3" {...form.bind("titre", { maxLength: 512 })}></textarea>
                </div>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-textarea">
                    Description
                  </label>
                  <textarea className="form-control" maxLength="512" placeholder="Max. 2048 caractères" id="my-textarea" name="" rows="3" {...form.bind("description", { maxLength: 512 })}></textarea>
                </div>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-select">
                    co-directeur
                  </label>
                  <select className="form-select" id="my-select" name="" {...form.bind("coDirecteur", { select: true })}>
                    {(professeurs)?.map((p, i) => (
                      <option key={i} value={`${ng(p.id)}`}>
                        {" "}{p.nom}{" "}{p.prenom}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="mb-3" htmlFor="my-select">
                    Formation Doctorale
                  </label>
                  <select className="form-select" id="my-select" name="" {...form.bind("formationDoctorale", { select: true })}>
                    {(formationDoctorales)?.map((f, i) => (
                      <option key={i} value={`${ng(f.id)}`}>
                        {" "}{f.titre}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" data-dismiss="modal" onClick={() => { modal.dismiss('Cross click') }} type="button">
                    {" annuler "}
                  </button>
                  <button className="btn btn-primary btn-confirmer" type="submit" onClick={() => { modal.close('Save click') }} disabled={form.invalid}>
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
    </Host>
  );
}
