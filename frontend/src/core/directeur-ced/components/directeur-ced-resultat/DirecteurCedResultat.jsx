// Port de src/app/core/directeur-ced/components/directeur-ced-resultat/directeur-ced-resultat.component.{ts,html,css} (Angular, DirecteurCedResultatComponent)
// Sélecteur Angular : [app-directeur-ced-resultat] — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { getResultats } from '../../../../services/ced/operationCedService';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function DirecteurCedResultat({ as: Host = 'div', className, ...hostAttrs }) {
  const [itemsCount, setItemsCount] = useState(undefined);
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [loading, setLoading] = useState(true);
  const [resultats, setResultats] = useState([]);

  // ngOnInit -> getResultats()
  useEffect(() => {
    let cancelled = false;
    let timer;
    getResultats()
      .then(data => {
        if (cancelled) return;
        setLoading(false);
        setAlert({ type: 'success', message: 'success' });
        setItemsCount(data.count);
        setResultats(data.results);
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
    if (loading) return;
    setLoading(true);
    getResultats(offset)
      .then(data => {
        setLoading(false);
        setAlert({ type: 'success', message: 'success' });
        setResultats(data.results);
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  return (
    <Host app-directeur-ced-resultat="" className={className} {...hostAttrs}>
      {(alert) && (
        <Alert data={alert} />
      )}
      {(loading) && (
        <Alert data={alert} />
      )}
      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th className="w-7" scope="col">
                  Sujet
                </th>
                <th className="w-7" scope="col">
                  cne
                </th>
                <th className="w-7" scope="col">
                  Candidat
                </th>
                <th className="w-7" scope="col">
                  Note dossier
                </th>
                <th className="w-7" scope="col">
                  Note Entretien
                </th>
                <th className="w-7" scope="col">
                  Moyenne generale
                </th>
                <th className="w-7" scope="col">
                  Decision
                </th>
              </tr>
            </thead>
            <tbody>
              {(resultats)?.map((r, i) => (
                <tr key={i}>
                  <td>
                    {r.sujet.titre}
                  </td>
                  <td>
                    {r.candidat.cne}
                  </td>
                  <td>
                    {r.candidat.nom}{" "}{r.candidat.prenom}
                  </td>
                  <td>
                    {r.noteDossier}
                  </td>
                  <td>
                    {r.noteEntretien}
                  </td>
                  <td>
                    {(r.noteDossier + r.noteEntretien) / 2}
                  </td>
                  <td>
                    {r.decision}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(resultats.length > 0) && (
            <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} />
          )}
        </div>
      </div>
    </Host>
  );
}
