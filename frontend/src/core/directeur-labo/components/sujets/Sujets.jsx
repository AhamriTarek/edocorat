// Port de src/app/core/directeur-labo/components/sujets/sujets.component.{ts,html,css} (Angular, SujetsComponent)
// Sélecteur Angular : app-sujets — élément hôte reproduit ci-dessous.
import { useEffect, useRef, useState } from 'react';
import swal from 'sweetalert';
import { addSujet as addSujetRequest, deleteSujet as deleteSujetRequest, getFormationsDoctorales, getProfesseurs, getSubjects, updateSujet } from '../../../../services/labo/laboSujetService';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../../shared/forms/ngForms';
import NgbModal from '../../../../shared/ngb/NgbModal';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function Sujets({ className, ...hostAttrs }) {
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [sujet_, setSujet_] = useState('');
  const [formationDoctorale_, setFormationDoctorale_] = useState('');
  const [sujets_, setSujets_] = useState([]);
  const [itemsCount, setItemsCount] = useState(undefined);
  const [alert, setAlert] = useState(undefined);
  const [formations, setFormations] = useState(undefined);
  const [professors, setProfessors] = useState(undefined);
  const [, setLoading] = useState(false);
  const [modal, setModal] = useState(null); // null | 'mymodal' (ajout) | 'mymodal1' (modification)
  const dLaboSujetIdRef = useRef(undefined);
  const sujetsRef = useRef([]);
  const syncSujets = list => { sujetsRef.current = list; setSujets_(list); };
  const dLaboform = useFormGroup(() => new FormGroup({
    titre: new FormControl('', [Validators.required]),
    professeurId: new FormControl('', [Validators.required]),
    coDirecteurId: new FormControl(''),
    formationDoctoraleId: new FormControl('', [Validators.required]),
  }));

  const getAllSujets = () => {
    getSubjects().then(x => {
      syncSujets(x.results);
      setIsFetchingItems(false);
      setItemsCount(x.count);
      setAlert({ type: 'success', message: 'Bienvenue' });
    }).catch(() => {
      setAlert({ type: 'error', message: 'error' });
    }).finally(() => {
      setLoading(false);
      setTimeout(() => setAlert(undefined), 3000);
    });
  };
  const getFormations = () => { getFormationsDoctorales().then(res => { setFormations(res); }); };
  const getProfessors = () => { getProfesseurs().then(res => { setProfessors(res); }); };
  // ngOnInit (rappelé aussi par les champs de recherche vidés)
  const ngOnInit = () => { getAllSujets(); getFormations(); getProfessors(); };
  useEffect(() => { ngOnInit(); }, []); // eslint-disable-line

  const filtrer = (valeur, get) => {
    if (valeur === '') {
      ngOnInit();
    } else {
      syncSujets(sujetsRef.current.filter(res => get(res).toLocaleLowerCase().match(valeur.toLocaleLowerCase())));
    }
  };

  const addSujet = () => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    const sujetLabo = dLaboform.toFormData();
    addSujetRequest(sujetLabo)
      .then(res => {
        syncSujets([...sujetsRef.current, res]);
        setLoading(false);
        setAlert({ type: 'success', message: 'ajouté avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        dLaboform.reset();
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const update = () => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    const dLaboSujet = dLaboform.value;
    updateSujet(dLaboSujet, dLaboSujetIdRef.current)
      .then(() => {
        setLoading(false);
        setAlert({ type: 'success', message: 'modifié avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        dLaboform.reset();
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const deleteSujet = sujet => {
    deleteSujetRequest(sujet.id)
      .then(() => {
        const list = [...sujetsRef.current];
        const index = list.indexOf(sujet);
        list.splice(index, 1);
        syncSujets(list);
        swal({ icon: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'loading', message: 'error lors de la suppression' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const onIndexChange = offset => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    getSubjects(offset)
      .then(d => {
        syncSujets(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  // fun(content, s) : ouvre la fenêtre de modification
  const fun = (content, s) => {
    dLaboform.setValue({
      titre: s.titre,
      professeurId: s.professeur.prenom,
      coDirecteurId: s.coDirecteur,
      formationDoctoraleId: s.formationDoctorale,
    });
    dLaboSujetIdRef.current = s.id;
    open(content);
  };
  const open = content => setModal(content);
  const closeModal = () => setModal(null);
  const dismissModal = () => setModal(null);

  return (
    <app-sujets className={className} {...hostAttrs}>
      <div className="container-fluid mt-3">
        <div className="row mb-3">
          <div className="col-6 m-start">
            <button className="btn btn-primary btn-sm" type="button" onClick={() => { open('mymodal') }}>
              <i className="bi bi-plus-square-dotted"></i>
              {" ajouter un sujet "}
            </button>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center my-3">
          <div className="col-3">
            <input className="form-control" type="text" name="" value={sujet_ ?? ''} onChange={($event) => { const v = $event.target.value; setSujet_(v); filtrer(v, r => r.titre); }} pattern={"[0-9]*(\\.[0-9]+)?"} placeholder="par sujet" />
          </div>
          <div className="col-3">
            <input className="form-control" type="text" name="" value={formationDoctorale_ ?? ''} onChange={($event) => { const v = $event.target.value; setFormationDoctorale_(v); filtrer(v, r => r.formationDoctorale.titre); }} pattern={"[0-9]*(\\.[0-9]+)?"} placeholder="par formation doctorale" />
          </div>
        </div>
        {(alert) && (
          <Alert data={alert} />
        )}
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th className="w-7" scope="col">
                  Titre
                </th>
                <th className="w-23" scope="col">
                  Directeur
                </th>
                <th className="w-7" scope="col">
                  co-directeur
                </th>
                <th className="w-29" scope="col">
                  Formation Doctorale
                </th>
                <th className="w-17" scope="col">
                  action
                </th>
              </tr>
            </thead>
            <tbody>
              {(sujets_)?.map((s, i) => (
                <tr key={i}>
                  <td>
                    {s?.titre}
                  </td>
                  <td>
                    {s?.professeur.prenom}{" "}{s?.professeur.nom}
                  </td>
                  <td>
                    {s?.coDirecteur?.nom}{" "}{s.coDirecteur?.prenom}
                  </td>
                  <td>
                    {s?.formationDoctorale?.titre}
                  </td>
                  <td className="d-flex flex-wrap justify-content-between align-items-center">
                    <button className="btn btn-primary btn-sm my-1" type="button" onClick={() => { fun('mymodal1', s) }}>
                      <i className="bi bi-pencil-square"></i>
                      {" modifier "}
                    </button>
                    <button className="btn btn-danger btn-sm my-1" type="button" onClick={() => { deleteSujet(s) }}>
                      <i className="bi bi-x-lg"></i>
                      {" supprimer "}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            {(isFetchingItems) && (
              // écart : <div> placé dans <tbody><tr><td> (un <div> directement dans <table> est refusé par React)
              <tbody>
                <tr>
                  <td colSpan={5}>
                    <div>
                      <h4>
                        <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
                      </h4>
                    </div>
                  </td>
                </tr>
              </tbody>
            )}
          </table>
        </div>
      </div>
      {(sujets_.length > 0) && (
        <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} />
      )}
      {/* -modal */}
      <NgbModal show={modal === 'mymodal'} ariaLabelledBy="modal-basic-title"  onClose={closeModal} onDismiss={dismissModal}>
      {(modal) => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100" role="document">
          <div className="modal-content">
            <div className="modal-body">
              <form onSubmit={($event) => { $event.preventDefault(); addSujet() }} noValidate>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-textarea">
                    Titre | Axe
                  </label>
                  <textarea className="form-control" maxLength="512" placeholder="Max. 512 caractères" id="my-textarea" name="" rows="7" {...dLaboform.bind("titre", { maxLength: 512 })}></textarea>
                </div>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-select">
                    Directeur
                  </label>
                  <select className="form-select" id="my-select" {...dLaboform.bind("professeurId", { select: true })}>
                    {(professors.results)?.map((p, i) => (
                      <option key={i} value={p.id}>
                        {" "}{p.prenom}{" "}{p.nom}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-select">
                    co-directeur
                  </label>
                  <select className="form-select" id="my-select" {...dLaboform.bind("coDirecteurId", { select: true })}>
                    {(professors.results)?.map((p, i) => (
                      <option key={i} value={p.id}>
                        {" "}{p.prenom}{" "}{p.nom}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="mb-3" htmlFor="my-select">
                    Formations Doctorale
                  </label>
                  <select className="form-select" id="my-select" {...dLaboform.bind("formationDoctoraleId", { select: true })}>
                    {(formations.results)?.map((f, i) => (
                      <option key={i} value={f.id}>
                        {" "}{f.titre}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" data-dismiss="modal" onClick={() => { modal.dismiss('Cross click') }} type="reset">
                    {" annuler "}
                  </button>
                  <button className="btn btn-primary btn-confirmer" type="submit" disabled={!dLaboform.valid} onClick={() => { modal.close('Save click') }}>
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
      <NgbModal show={modal === 'mymodal1'} ariaLabelledBy="modal-basic-title"  onClose={closeModal} onDismiss={dismissModal}>
      {(modal) => (
      <>
        <div className="modal-dialog modal-dialog-centered w-100" role="document">
          <div className="modal-content">
            <div className="modal-body">
              <form onSubmit={($event) => { $event.preventDefault(); update() }} noValidate>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-textarea">
                    Titre | Axe
                  </label>
                  <textarea className="form-control" maxLength="512" placeholder="Max. 512 caractères" id="my-textarea" name="" rows="3" {...dLaboform.bind("titre", { maxLength: 512 })}></textarea>
                </div>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-select">
                    Directeur
                  </label>
                  <select className="form-select" id="my-select" {...dLaboform.bind("professeurId", { select: true })}>
                    {(professors.results)?.map((p, i) => (
                      <option key={i} value={p.id}>
                        {" "}{p.prenom}{" "}{p.nom}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group mb-3">
                  <label className="mb-3" htmlFor="my-select">
                    co-directeur
                  </label>
                  <select className="form-select" id="my-select" {...dLaboform.bind("coDirecteurId", { select: true })}>
                    {(professors.results)?.map((p, i) => (
                      <option key={i} value={p.id}>
                        {" "}{p.prenom}{" "}{p.nom}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="mb-3" htmlFor="my-select">
                    Formations Doctorale
                  </label>
                  <select className="form-select" id="my-select" {...dLaboform.bind("formationDoctoraleId", { select: true })}>
                    {(formations.results)?.map((f, i) => (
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
                  <button className="btn btn-primary btn-confirmer" type="submit" onClick={() => { modal.close('Save click') }} disabled={dLaboform.invalid}>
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
    </app-sujets>
  );
}
