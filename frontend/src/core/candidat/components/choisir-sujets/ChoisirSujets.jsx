// Port de src/app/core/candidat/components/choisir-sujets/choisir-sujets.component.{ts,html,css} (Angular, ChoisirSujetsComponent)
// Sélecteur Angular : [app-choisir-sujets] — élément hôte reproduit ci-dessous.
import { useEffect, useRef, useState } from 'react';
import { useTranslate } from '../../../../i18n';
import { getConfigInfo } from '../../../../services/candidat/candidatService';
import { deletePostule, getPublishedSubjects, getSelectedSubjects, postuler } from '../../../../services/candidat/candidatPostulerService';
import { boundChecked } from '../../../../utils/ng';
import NgLink from '../../../../shared/router/NgLink';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function ChoisirSujets({ as: Host = 'div', className, ...hostAttrs }) {
  const { t } = useTranslate();
  const [sujets, setSujets] = useState([]);
  const [labo, setLabo] = useState('');
  const [formationDotorale, setFormationDotorale] = useState('');
  const [sujet, setSujet] = useState('');
  const [maxSujets, setMaxSujets] = useState(0);
  const [itemsCount, setItemsCount] = useState(undefined);
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [selectedSubjectsId, setSelectedSubjectsId] = useState([]);
  const [alert, setAlert] = useState(undefined);
  const [, setPostules] = useState([]);
  const [nbrSujets, setNbrSujets] = useState(0);
  // copies synchrones des tableaux (les gestionnaires Angular les modifient sur place)
  const selectedRef = useRef([]);
  const postulesRef = useRef([]);
  const syncSelected = list => { selectedRef.current = list; setSelectedSubjectsId(list); };
  const syncPostules = list => { postulesRef.current = list; setPostules(list); };

  const getPublishedSujets = isCancelled => {
    getPublishedSubjects().then(res => {
      if (isCancelled?.()) return;
      setSujets(res.results);
      setItemsCount(res.count);
      setIsFetchingItems(false);
    });
  };
  const getConfig = isCancelled => {
    getConfigInfo().then(res => {
      if (isCancelled?.()) return;
      setMaxSujets(res.max_sujet_postuler);
    });
  };
  // ngOnInit (rappelé aussi par les champs de recherche vidés, comme dans l'Angular)
  const ngOnInit = isCancelled => {
    getSelectedSubjects().then(d => {
      if (isCancelled?.()) return;
      const nextPostules = [...postulesRef.current];
      const nextIds = [...selectedRef.current];
      d.results.forEach(p => {
        nextPostules.push(p);
        nextIds.push(p.sujet.id);
      });
      syncPostules(nextPostules);
      syncSelected(nextIds);
    });
    getPublishedSujets(isCancelled);
    getConfig(isCancelled);
    getSelectedSubjects().then(res => {
      if (isCancelled?.()) return;
      setNbrSujets(res.results.length);
    });
  };
  useEffect(() => {
    let cancelled = false;
    ngOnInit(() => cancelled);
    return () => { cancelled = true; };
    // eslint-disable-next-line
  }, []);

  const filtrer = (valeur, get) => {
    if (valeur === '') {
      ngOnInit();
    } else {
      setSujets(prev => prev.filter(res => get(res).toLocaleLowerCase().match(valeur.toLocaleLowerCase())));
    }
  };

  const handleAddPostule = subjet_id => {
    syncSelected([...selectedRef.current, subjet_id]);
    setAlert({ type: 'loading', message: 'Entrain de postuler pour le sujet' });
    postuler(subjet_id)
      .then(f => {
        if (f) {
          syncPostules([...postulesRef.current, f]);
          setAlert({ type: 'success', message: 'Sujet postuler avec success' });
          setNbrSujets(n => n + 1);
        } else {
          setAlert({ type: 'error', message: 'Error' });
        }
      })
      .then(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const handleDeletePostule = (index, subjet_id) => {
    const ids = [...selectedRef.current];
    ids.splice(index, 1);
    syncSelected(ids);
    setAlert({ type: 'loading', message: "Entrain d'enlever le sujet choisi" });
    let postule, pindex;
    postulesRef.current.every((p, i) => {
      if (p.sujet.id === subjet_id) {
        postule = p;
        pindex = i;
      }
      return p.sujet.id !== subjet_id;
    });
    if (postule) {
      deletePostule(postule.id)
        .then(d => {
          if (d) {
            const list = [...postulesRef.current];
            list.splice(pindex, 1);
            syncPostules(list);
            setAlert({ type: 'success', message: 'Sujet choisi enlever avec success' });
            setNbrSujets(n => n - 1);
          } else {
            setAlert({ type: 'error', message: "Erreur d'opération. Réessayez plus tard" });
          }
        })
        .finally(() => {
          setTimeout(() => setAlert(undefined), 3000);
        });
    } else {
      setAlert(undefined);
    }
  };

  const onSelectSubjet = (event, subjet_id) => {
    const target = event.target;
    const index = selectedRef.current.indexOf(subjet_id);
    if (!target.checked) {
      if (index > -1) {
        handleDeletePostule(index, subjet_id);
        return;
      }
    }
    if (selectedRef.current.length >= maxSujets) return;
    if (index > -1) return;
    handleAddPostule(subjet_id);
  };

  const onIndexChange = offset => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    getPublishedSubjects(offset)
      .then(d => {
        setSujets(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <Host app-choisir-sujets="" className={className} {...hostAttrs}>
      {(alert) && (
        <Alert data={alert} />
      )}
      {(isFetchingItems) && (
        <div>
          <h4>
            <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
          </h4>
        </div>
      )}
      {(!isFetchingItems) && (
        <div className="p-1">
          <NgLink as="button" routerLink={"/candidat/sujets_choisies"} className="btn btn-primary" type="button">
            <i className="bi bi-cart"></i>
            <span className="badge badge-light">
              {nbrSujets}{" Sujets"}
            </span>
          </NgLink>
        </div>
      )}
      <ol className="list-group list-group-flush">
        <li className="list-group-item">
          {" "}{t('candidat.postuler_details.conseil_1')}{" "}
        </li>
        <li className="list-group-item">
          {" "}{t('candidat.postuler_details.conseil_2')}{" "}
        </li>
        <li className="list-group-item">
          {" "}{t('candidat.postuler_details.conseil_3')}{" "}
        </li>
      </ol>
      <div className="col-12 mt-5">
        <div className="d-flex justify-content-between align-items-center my-3">
          <div className="col-3">
            <input className="form-control" type="text" name="" value={labo ?? ''} onChange={($event) => { const v = $event.target.value; setLabo(v); filtrer(v, r => r.titre); }} pattern={"[0-9]*(\\.[0-9]+)?"} placeholder="par labo" />
          </div>
          <div className="col-3">
            <input className="form-control" type="text" name="" value={sujet ?? ''} onChange={($event) => { const v = $event.target.value; setSujet(v); filtrer(v, r => r.titre); }} pattern={"[0-9]*(\\.[0-9]+)?"} placeholder="par sujet" />
          </div>
          <div className="col-3">
            <input className="form-control" type="text" name="" value={formationDotorale ?? ''} onChange={($event) => { const v = $event.target.value; setFormationDotorale(v); filtrer(v, r => r.formationDoctorale.titre); }} pattern={"[0-9]*(\\.[0-9]+)?"} placeholder="par formation doctorale" />
          </div>
        </div>
        <table className="table table-responsive table-bordered">
          <thead>
            <tr className="table-primary">
              <th className="w-7" scope="col">
                action
              </th>
              <th className="w-32" scope="col">
                Laboratoire
              </th>
              <th className="w-16" scope="col">
                Prof
              </th>
              <th className="w-20" scope="col">
                Sujet
              </th>
              <th className="w-16" scope="col">
                CED
              </th>
              <th className="w-17" scope="col">
                Formation doctorale
              </th>
            </tr>
          </thead>
          {(!isFetchingItems) && (
            <tbody>
              {(sujets)?.map((s, i) => (
                <tr key={i}>
                  <td>
                    <input className="form-check form-check-lg" disabled={selectedSubjectsId.length >= maxSujets &&
                selectedSubjectsId.indexOf(s.id) === -1} name="btSelectItem" type="checkbox" onChange={($event) => { onSelectSubjet($event, s.id) }} ref={boundChecked(selectedSubjectsId.indexOf(s.id) > -1)} />
                  </td>
                  <td>
                    {" "}{s.formationDoctorale.titre}{" "}
                  </td>
                  <td>
                    {s.professeur.prenom}{" "}{s.professeur.nom}
                  </td>
                  <td>
                    {" "}{s.titre}{" "}
                  </td>
                  <td>
                    {" "}{s.formationDoctorale["ced"]["titre"]}{" "}
                  </td>
                  <td>
                    {" "}{s.formationDoctorale.titre}{" "}
                  </td>
                </tr>
              ))}
            </tbody>
          )}
          {(isFetchingItems) && (
            // écart : <div> placé dans <tbody><tr><td> (un <div> directement dans <table> est refusé par React)
            <tbody>
              <tr>
                <td colSpan={6}>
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
        {(sujets.length > 0) && (
          <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} />
        )}
      </div>
    </Host>
  );
}
