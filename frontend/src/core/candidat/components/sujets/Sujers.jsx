// Port de src/app/core/candidat/components/sujets/sujers.component.{ts,html,css} (Angular, SujersComponent)
// Sélecteur Angular : [app-sujers] — élément hôte reproduit ci-dessous.
import { useEffect, useRef, useState } from 'react';
import './Sujers.css';
import { deletePostule, getSelectedSubjects, updatePostuler as updatePostulerRequest } from '../../../../services/candidat/candidatPostulerService';
import { FormControl, FormGroup, useFormGroup } from '../../../../shared/forms/ngForms';
import Alert from '../../../../shared/components/alert/Alert';

export default function Sujers({ as: Host = 'div', className, ...hostAttrs }) {
  const [sujets, setSujets] = useState([]);
  const [alert, setAlert] = useState(undefined);
  const [message] = useState("aucun sujet n'est choisi pour le moment,les sujets choisies vont apparaitre ici");
  const [NoSujets, setNoSujets] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const Sujetform = useFormGroup(() => new FormGroup({ pathFile: new FormControl('') }));
  // la liste et l'indicateur sont modifiés sur place par les gestionnaires Angular : copies synchrones
  const sujetsRef = useRef([]);
  const noSujetsRef = useRef(false);
  const syncSujets = list => { sujetsRef.current = list; setSujets([...list]); };
  const toggleNoSujets = () => { noSujetsRef.current = !noSujetsRef.current; setNoSujets(noSujetsRef.current); };

  // ngOnInit
  useEffect(() => {
    let cancelled = false;
    getSelectedSubjects().then(res => {
      if (cancelled) return;
      setIsFetchingItems(false);
      syncSujets(res.results);
      if (sujetsRef.current.length <= 0) toggleNoSujets();
    });
    return () => { cancelled = true; };
  }, []);

  const deleteSujet = s => {
    deletePostule(s.id)
      .then(() => {
        const list = [...sujetsRef.current];
        const index = list.indexOf(s);
        list.splice(index, 1);
        syncSujets(list);
        setAlert({ type: 'loading', message: 'supprimé avec succès' });
        if (sujetsRef.current.length <= 0) toggleNoSujets();
      })
      .then(() => {
        if (sujetsRef.current.length <= 0) toggleNoSujets();
      })
      .catch(() => {
        setAlert({ type: 'loading', message: 'erreur lors de la suppression' });
      })
      .finally(() => {
        if (sujetsRef.current.length <= 0) toggleNoSujets();
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const updatePostuler = s => {
    const formData = Sujetform.toFormData();
    formData.set('pathFile', formData.get('pathFile[0]'));
    formData.delete('pathFile[0]');
    if (formData.get('pathFile') === 'null') {
      formData.delete('pathFile');
    }
    updatePostulerRequest(formData, s.id)
      .then(() => setAlert({ type: 'loading', message: "entrain d'importer" }))
      .catch(() => {
        setAlert({ type: 'loading', message: "Une erreur s'est produite de notre côté, réessayez plus tard" });
      });
  };

  const onFileSelected = event => {
    setErrorText(undefined);
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.size > 4194304) {
        Sujetform.controls['pathFile'].setValue('');
        setErrorText('La taille du fichier du diplome ne peut pas être supérieure à 4 Mo');
        return;
      }
    }
  };

  return (
    <Host app-sujers="" className={className} {...hostAttrs}>
      {(alert) && (
        <Alert data={alert} _ngcontent-cand-sujers="" />
      )}
      {(isFetchingItems) && (
        <div className="text-center" _ngcontent-cand-sujers="">
          <h4 _ngcontent-cand-sujers="">
            <img src="/assets/images/connexion/loading.webp" width="300" height="100" _ngcontent-cand-sujers="" />
          </h4>
        </div>
      )}
      {(NoSujets) && (
        <p className="p-3 text-primary text-center border border-primary" _ngcontent-cand-sujers="">
          <i className="bi bi-card-checklist" _ngcontent-cand-sujers=""></i>
          {" "}{message}
        </p>
      )}
      {(errorText) && (
        <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3" _ngcontent-cand-sujers="">
          {" "}{errorText}{" "}
        </h5>
      )}
      <div className="" style={{ width: "100%" }} _ngcontent-cand-sujers="">
        <ul className="list-group list-group-flush" _ngcontent-cand-sujers="">
          {(sujets)?.map((s, i) => (
            <li key={i} className="card list-group-item my-3 shadow border border-primary" _ngcontent-cand-sujers="">
              <p _ngcontent-cand-sujers="">
                <span className="fs-6 fw-bold text-primary" _ngcontent-cand-sujers="">
                  {"Sujet | Axe | Thème : "}
                </span>
                {" "}{s.sujet.titre}
              </p>
              <p _ngcontent-cand-sujers="">
                <span className="fs-6 fw-bold text-primary" _ngcontent-cand-sujers="">
                  {"Professeur : "}
                </span>
                {" "}{s.sujet.professeur.prenom}{" "}{s.sujet.professeur.nom}
              </p>
              {(s.pathFile) && (
                <p className="fs-bold" _ngcontent-cand-sujers="">
                  <span className="fs-6 fw-bold text-primary" _ngcontent-cand-sujers="">
                    {"projet de thèse importé : "}
                  </span>
                  {" "}{s.pathFile.substring(s.pathFile.lastIndexOf('/') + 1)}
                </p>
              )}
              <form onSubmit={($event) => { $event.preventDefault(); updatePostuler(s) }} noValidate _ngcontent-cand-sujers="">
                <div className="border p-1 d-flex justify-content-between align-items-center" _ngcontent-cand-sujers="">
                  <p className="fs-bold text-danger" _ngcontent-cand-sujers="">
                    importer votre projet de thèse :
                  </p>
                  <input type="file" accept="application/pdf" {...Sujetform.bind("pathFile", { type: "file" })} onChange={($event) => { onFileSelected($event, 'dfile') }} _ngcontent-cand-sujers="" />
                  <button className="btn btn-primary m-1" type="submit" _ngcontent-cand-sujers="">
                    confirmer
                  </button>
                </div>
              </form>
              <button className="my-3 btn btn-primary" onClick={() => { deleteSujet(s) }} _ngcontent-cand-sujers="">
                <i className="bi bi-trash3-fill fs-23 text-white text-primary" _ngcontent-cand-sujers=""></i>
                {" supprimer de mes choix "}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Host>
  );
}
