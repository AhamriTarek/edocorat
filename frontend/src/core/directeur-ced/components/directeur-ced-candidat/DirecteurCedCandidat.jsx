// Port de src/app/core/directeur-ced/components/directeur-ced-candidat/directeur-ced-candidat.component.{ts,html,css} (Angular, DirecteurCedCandidatComponent)
// Sélecteur Angular : [app-directeur-ced-candidat] — élément hôte reproduit ci-dessous.
import { ng } from '../../../../utils/ng';
import { useEffect, useState } from 'react';
import { getCandidats } from '../../../../services/ced/operationCedService';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function DirecteurCedCandidat({ as: Host = 'div', className, ...hostAttrs }) {
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [loading, setLoading] = useState(true);
  const [itemsCount, setItemsCount] = useState(undefined);
  const [candidats, setCandidats] = useState([]);

  // ngOnInit -> getCandidats()
  useEffect(() => {
    let cancelled = false;
    let timer;
    getCandidats()
      .then(data => {
        if (cancelled) return;
        setLoading(false);
        setItemsCount(data.count);
        setCandidats(data.results);
      })
      .catch(() => {
        if (cancelled) return;
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
        setAlert({ type: 'success', message: 'success' });
        timer = setTimeout(() => setAlert(undefined), 3000);
      });
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  const onIndexChange = offset => {
    if (loading) return;
    setLoading(true);
    getCandidats(offset)
      .then(d => {
        setCandidats(d.results);
      })
      .finally(() => setLoading(false));
  };

  return (
    <Host app-directeur-ced-candidat="" className={className} {...hostAttrs}>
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
                  Cne
                </th>
                <th className="w-15" scope="col">
                  Candidat
                </th>
                <th className="w-13" scope="col">
                  Sujet
                </th>
                <th className="w-13" scope="col">
                  Directeur
                </th>
                <th className="w-13" scope="col">
                  co-directeur
                </th>
                <th className="w-43" scope="col">
                  Formation Doctorale
                </th>
                <th className="w-43" scope="col">
                  laboratoire
                </th>
              </tr>
            </thead>
            <tbody>
              {(candidats)?.map((c, i) => (
                <tr key={i}>
                  <td>
                    {c.candidat.cne}
                  </td>
                  <td>
                    {c.candidat.nom}{" "}{c.candidat.prenom}
                  </td>
                  <td>
                    {c.sujet.titre}
                  </td>
                  <td>
                    {c.sujet.professeur.nom}{" "}{c.sujet.professeur.prenom}
                  </td>
                  <td>
                    {ng(c.sujet["coDirecteur"] ? c.sujet["coDirecteur"] : "")}
                  </td>
                  <td>
                    {" "}{ng(c.sujet["formationDoctorale"] ? c.sujet["formationDoctorale"] : "")}{" "}
                  </td>
                  <td>
                    {ng(c.sujet["laboratoire"] ? c.sujet["laboratoire"] : "")}{" "}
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
    </Host>
  );
}
