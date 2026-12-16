// Port de src/app/core/directeur-pole/components/pole-sujet/pole-sujet.component.{ts,html,css} (Angular, PoleSujetComponent)
// Sélecteur Angular : app-pole-sujet — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { fetchPoleSujets } from '../../../../services/pole/poleServices';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function PoleSujet({ className, ...hostAttrs }) {
  const [alert, setAlert] = useState(undefined);
  const [itemsCount, setItemsCount] = useState(undefined);
  const [Psujets, setPsujets] = useState([]);
  const [sujet_, setSujet_] = useState('');
  const [formationDoctorale_, setFormationDoctorale_] = useState('');
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [laboratoire_, setLaboratoire_] = useState('');

  const getPoleSubjects = () => {
    fetchPoleSujets()
      .then(x => {
        setIsFetchingItems(false);
        setPsujets(x.results);
        setItemsCount(x.count);
      })
      .catch(() => {
        setAlert({ type: 'loading', message: 'error lors de la suppression' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };
  // ngOnInit (rappelé aussi par les champs de recherche vidés)
  const ngOnInit = () => { getPoleSubjects(); };
  useEffect(() => { ngOnInit(); }, []); // eslint-disable-line

  const filtrer = (valeur, get) => {
    if (valeur === '') {
      ngOnInit();
    } else {
      setPsujets(prev => prev.filter(res => get(res).toLocaleLowerCase().match(valeur.toLocaleLowerCase())));
    }
  };
  const onIndexChange = offset => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    fetchPoleSujets(offset)
      .then(d => {
        setPsujets(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <app-pole-sujet className={className} {...hostAttrs}>
      <div className="d-flex justify-content-between align-items-center my-3">
        <div className="col-3">
          <input className="form-control" type="text" name="" value={sujet_ ?? ''} onChange={($event) => { const v = $event.target.value; setSujet_(v); filtrer(v, r => r.titre); }} pattern={"[0-9]*(\\.[0-9]+)?"} placeholder="par sujet" />
        </div>
        <div className="col-3">
          <input className="form-control" type="text" name="" value={laboratoire_ ?? ''} onChange={($event) => { const v = $event.target.value; setLaboratoire_(v); filtrer(v, r => r['laboratoire'].nom); }} pattern={"[0-9]*(\\.[0-9]+)?"} placeholder="par laboratoire" />
        </div>
        <div className="col-3">
          <input className="form-control" type="text" name="" value={formationDoctorale_ ?? ''} onChange={($event) => { const v = $event.target.value; setFormationDoctorale_(v); filtrer(v, r => r.formationDoctorale.titre); }} pattern={"[0-9]*(\\.[0-9]+)?"} placeholder="par formation doctorale" />
        </div>
      </div>
      <div className="container-fluid mt-3">
        {(alert) && (
          <Alert data={alert} />
        )}
        <div className="table-responsive">
          {(!isFetchingItems) && (
            <table className="table table-align-middle">
              <thead>
                <tr className="table-primary">
                  <th className="w-7" scope="col">
                    Titre | Sujet | thème
                  </th>
                  <th className="w-23" scope="col">
                    Directeur
                  </th>
                  <th className="w-7" scope="col">
                    Co-Directeur
                  </th>
                  <th className="w-23" scope="col">
                    Labo
                  </th>
                  <th className="w-23" scope="col">
                    Formation Doctorale
                  </th>
                  <th className="w-23" scope="col">
                    CED
                  </th>
                </tr>
              </thead>
              <tbody>
                {(Psujets)?.map((ps, i) => (
                  <tr key={i}>
                    <td>
                      {ps?.titre}
                    </td>
                    <td>
                      {ps?.professeur?.prenom}{" "}{ps.professeur?.nom}
                    </td>
                    <td>
                      {ps?.coDirecteur?.prenom}{" "}{ps.coDirecteur?.nom}
                    </td>
                    <td>
                      {ps['laboratoire'].nom}
                    </td>
                    <td>
                      {ps?.formationDoctorale?.titre}
                    </td>
                    <td>
                      {ps?.formationDoctorale?.ced['titre']}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {(isFetchingItems) && (
            <div>
              <h4>
                <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
              </h4>
            </div>
          )}
        </div>
        {(Psujets.length > 0) && (
          <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} />
        )}
      </div>
    </app-pole-sujet>
  );
}
