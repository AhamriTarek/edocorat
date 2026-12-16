// Port de src/app/core/directeur-labo/components/resultats/resultats.component.{ts,html,css} (Angular, ResultatsComponent)
// Sélecteur Angular : app-resultats — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { fetchResultats } from '../../../../services/labo/laboSujetService';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function Resultats({ className, ...hostAttrs }) {
  const [candidatInfos, setCandidatInfos] = useState(undefined);
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [itemsCount, setItemsCount] = useState(undefined);
  const [isFetchingItems, setIsFetchingItems] = useState(true);

  // ngOnInit -> fetchResultats()
  useEffect(() => {
    let cancelled = false;
    let timer;
    fetchResultats()
      .then(res => {
        if (cancelled) return;
        setCandidatInfos(res);
        setIsFetchingItems(false);
        setItemsCount(res.count);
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
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    fetchResultats(offset)
      .then(d => {
        setCandidatInfos(prev => ({ ...prev, results: d.results }));
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <app-resultats className={className} {...hostAttrs}>
      <Alert data={alert} />
      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr className="table-primary">
                <th className="w-7" scope="col">
                  CNE
                </th>
                <th className="w-15" scope="col" data-field="sujet">
                  sujet
                </th>
                <th className="w-13" scope="col">
                  Candidat
                </th>
                <th className="w-13" scope="col">
                  Note dossier
                </th>
                <th className="w-43" scope="col">
                  Note entretien
                </th>
                <th className="w-13" scope="col">
                  Moyenne generale
                </th>
                <th className="w-13" scope="col">
                  Decision
                </th>
              </tr>
            </thead>
            <tbody>
              {(candidatInfos?.results)?.map((cInfos, i) => (
                <tr key={i}>
                  <td className="text-primary fs-bold">
                    {cInfos.candidat.cne}
                  </td>
                  <td>
                    {cInfos.sujet.titre}
                  </td>
                  <td>
                    {cInfos.candidat.prenom}{" "}{cInfos.candidat.nom}
                  </td>
                  <td>
                    {cInfos.noteEntretien}
                  </td>
                  <td>
                    {cInfos.noteDossier}
                  </td>
                  <td>
                    {(cInfos.noteDossier + cInfos.noteEntretien) / 2}
                  </td>
                  <td>
                    {cInfos.decision}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(isFetchingItems) && (
            <div>
              <h4>
                <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
              </h4>
            </div>
          )}
          {(candidatInfos?.['length'] > 0) && (
            <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} />
          )}
        </div>
      </div>
    </app-resultats>
  );
}
