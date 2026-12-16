// Port de src/app/core/directeur-ced/components/directeur-ced-commission/directeur-ced-commission.component.{ts,html,css} (Angular, DirecteurCedCommissionComponent)
// Sélecteur Angular : [app-directeur-ced-commission] — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { getCommissions } from '../../../../services/ced/operationCedService';
import Alert from '../../../../shared/components/alert/Alert';

export default function DirecteurCedCommission({ as: Host = 'div', className, ...hostAttrs }) {
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [loading, setLoading] = useState(true);
  const [commissions, setCommissions] = useState([]);

  // ngOnInit -> getCommissions()
  useEffect(() => {
    let cancelled = false;
    let timer;
    getCommissions()
      .then(data => {
        if (cancelled) return;
        setLoading(false);
        setCommissions(data.results);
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

  return (
    <Host app-directeur-ced-commission="" className={className} {...hostAttrs}>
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
                  date
                </th>
                <th className="w-23" scope="col">
                  Lieu
                </th>
                <th className="w-7" scope="col">
                  Heure
                </th>
                <th className="w-23" scope="col">
                  Sujets
                </th>
                <th className="w-23" scope="col">
                  Membres
                </th>
                <th className="w-23" scope="col">
                  laboratoire
                </th>
              </tr>
            </thead>
            <tbody>
              {(commissions)?.map((c, i) => (
                <tr key={i}>
                  <td>
                    {c.dateCommission}
                  </td>
                  <td>
                    {c.heure}
                  </td>
                  <td>
                    {c.lieu}
                  </td>
                  <td>
                    <ul>
                      {(c.sujets)?.map((s, i) => (
                        <li key={i}>
                          {" "}{s.titre}{" "}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    <ul>
                      {(c.participants)?.map((p, i) => (
                        <li key={i}>
                          {" "}{p.nom}{" "}{p.prenom}{" "}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    {c.labo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Host>
  );
}
