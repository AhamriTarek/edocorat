// Port de src/app/core/directeur-pole/components/pole-commission/pole-commission.component.{ts,html,css} (Angular, PoleCommissionComponent)
// Sélecteur Angular : app-pole-commission — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { getCommissions } from '../../../../services/pole/poleServices';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function PoleCommission({ className, ...hostAttrs }) {
  const [itemsCount, setItemsCount] = useState(undefined);
  const [commissions, setCommissions] = useState([]);
  const [isFetchingItems, setIsFetchingItems] = useState(true);

  // ngOnInit -> getCommissions()
  useEffect(() => {
    let cancelled = false;
    getCommissions()
      .then(data => {
        if (cancelled) return;
        setIsFetchingItems(false);
        setItemsCount(data.count);
        setCommissions(data.results);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const onIndexChange = offset => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    getCommissions(offset)
      .then(d => {
        setCommissions(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <app-pole-commission className={className} {...hostAttrs}>
      <div className="container-fluid mt-3">
        <div className="table-responsive">
          {(!isFetchingItems) && (
            <table className="table table-align-middle">
              <thead>
                <tr className="table-primary">
                  <th className="w-13" scope="col">
                    date
                  </th>
                  <th className="w-13" scope="col">
                    heure
                  </th>
                  <th className="w-15" scope="col">
                    lieu
                  </th>
                  <th className="w-43" scope="col">
                    sujet
                  </th>
                  <th className="w-43" scope="col">
                    membres
                  </th>
                  <th className="w-43" scope="col">
                    Labo
                  </th>
                  <th className="w-43" scope="col">
                    CED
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
                    <td>
                      ced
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
        {(commissions.length > 0) && (
          <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} />
        )}
      </div>
    </app-pole-commission>
  );
}
