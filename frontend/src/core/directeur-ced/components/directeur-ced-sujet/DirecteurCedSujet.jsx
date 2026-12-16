// Port de src/app/core/directeur-ced/components/directeur-ced-sujet/directeur-ced-sujet.component.{ts,html,css} (Angular, DirecteurCedSujetComponent)
// Sélecteur Angular : [app-directeur-ced-sujet] — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { getFormationDoctorales, getProfesseurs, getSujets } from '../../../../services/ced/operationCedService';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function DirecteurCedSujet({ as: Host = 'div', className, ...hostAttrs }) {
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [loading, setLoading] = useState(true);
  const [sujets, setSujets] = useState([]);
  const [itemsCount, setItemsCount] = useState(undefined);
  const [isFetchingItems, setIsFetchingItems] = useState(true);

  // ngOnInit : sujets, puis professeurs, puis formations doctorales (chaîne de then comme l'Angular)
  useEffect(() => {
    let cancelled = false;
    let timer;
    getSujets()
      .then(res => {
        if (cancelled) return;
        setSujets(res.results);
        setItemsCount(res.count);
        setIsFetchingItems(false);
      })
      .then(() => { getProfesseurs(); })
      .then(() => { getFormationDoctorales(); })
      .catch(() => {
        if (cancelled) return;
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
        setAlert({ type: 'success', message: 'Bienvenue' });
        timer = setTimeout(() => setAlert(undefined), 3000);
      });
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  const onIndexChange = offset => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    getSujets(offset)
      .then(d => {
        setSujets(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <Host app-directeur-ced-sujet="" className={className} {...hostAttrs}>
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
              </tr>
            </thead>
            {(!isFetchingItems) && (
              <tbody>
                {(sujets)?.map((s, i) => (
                  <tr key={i} className="align-text-bottom">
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
                  </tr>
                ))}
              </tbody>
            )}
            {(isFetchingItems) && (
              // écart : <div> placé dans <tbody><tr><td> (un <div> directement dans <table> est refusé par React)
              <tbody>
                <tr>
                  <td colSpan={9}>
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
      </div>
    </Host>
  );
}
