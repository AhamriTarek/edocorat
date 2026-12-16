// Port de src/app/core/directeur-pole/components/pole-candidat/pole-candidat.component.{ts,html,css} (Angular, PoleCandidatComponent)
// Sélecteur Angular : app-pole-candidat — élément hôte reproduit ci-dessous.
import { ng } from '../../../../utils/ng';
import { useEffect, useState } from 'react';
import { fetchPoleCandidats } from '../../../../services/pole/poleServices';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function PoleCandidat({ className, ...hostAttrs }) {
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [itemsCount, setItemsCount] = useState(undefined);
  const [candidats, setCandidats] = useState([]);

  // ngOnInit -> getPoleSubjects()
  useEffect(() => {
    let cancelled = false;
    let timer;
    fetchPoleCandidats()
      .then(x => {
        if (cancelled) return;
        setCandidats(x.results);
        setItemsCount(x.count);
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
    setAlert({ type: 'loading', message: 'loading' });
    fetchPoleCandidats(offset)
      .then(d => {
        setCandidats(d.results);
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  return (
    <app-pole-candidat className={className} {...hostAttrs}>
      {/* <app-alert *ngIf="alert" [data]="alert"></app-alert> <app-alert *ngIf="loading" [data]="alert"></app-alert> */}
      <Alert data={alert} />
      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th className="w-7" scope="col">
                  Titre Sujet
                </th>
                <th className="w-23" scope="col">
                  Directeur
                </th>
                <th className="w-7" scope="col">
                  Co-Directeur
                </th>
                <th className="w-7" data-field="CNE" data-filter-control="input" data-sortable="true" scope="col">
                  {" CNE "}
                </th>
                <th className="w-15" scope="col">
                  Nom
                </th>
                <th className="w-15" scope="col">
                  Prenom
                </th>
                <th className="w-23" scope="col">
                  Labo
                </th>
                <th className="w-23" scope="col">
                  Formation Doctorale
                </th>
                <th className="23" scope="col">
                  CED
                </th>
              </tr>
            </thead>
            <tbody>
              {(candidats)?.map((c, i) => (
                <tr key={i}>
                  <td>
                    {c.sujet.titre}
                  </td>
                  <td>
                    {c.sujet.professeur.nom}{" "}{c.sujet.professeur.prenom}
                  </td>
                  <td>
                    {" "}{ng(c.sujet["coDirecteur"])}{" "}
                  </td>
                  <td>
                    {c.candidat.cne}
                  </td>
                  <td>
                    {c.candidat.nom}
                  </td>
                  <td>
                    {c.candidat.prenom}
                  </td>
                  <td>
                    {ng(c.sujet["laboratoire"])}
                  </td>
                  <td>
                    {ng(c.sujet["formationDoctorale"])}
                  </td>
                  <td>
                    {ng(c.sujet["ced"])}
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
    </app-pole-candidat>
  );
}
