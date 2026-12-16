// Port de src/app/core/directeur-pole/components/pole-inscription/pole-inscription.component.{ts,html,css} (Angular, PoleInscriptionComponent)
// Sélecteur Angular : app-pole-inscription — élément hôte reproduit ci-dessous.
import { ng } from '../../../../utils/ng';
import { useEffect, useState } from 'react';
import { fetchPoleInscriptions } from '../../../../services/pole/poleServices';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function PoleInscription({ className, ...hostAttrs }) {
  const [PInscriptions, setPInscriptions] = useState([]);
  const [alert, setAlert] = useState(undefined);
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [itemsCount, setItemsCount] = useState(undefined);
  // le template Angular lit « candidats » (propriété absente du composant : erreur à l'exécution,
  // pagination jamais affichée) : liste vide pour obtenir le même rendu
  const candidats = [];

  // ngOnInit -> getPoleInscriptions()
  useEffect(() => {
    let cancelled = false;
    let timer;
    fetchPoleInscriptions()
      .then(x => {
        if (cancelled) return;
        setPInscriptions(x.results);
        setIsFetchingItems(false);
        setItemsCount(x.count);
      })
      .catch(() => {
        if (cancelled) return;
        setAlert({ type: 'loading', message: 'error lors de la suppression' });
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
    fetchPoleInscriptions(offset)
      .then(d => {
        setPInscriptions(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <app-pole-inscription className={className} {...hostAttrs}>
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
                <th className="w-7" scope="col">
                  {" CNE "}
                </th>
                <th className="w-15" scope="col">
                  Nom et Prénom
                </th>
                <th className="w-7" scope="col">
                  Date Dépôt
                </th>
                <th className="w-23" scope="col">
                  Directeur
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
              {(PInscriptions)?.map((c, i) => (
                <tr key={i}>
                  <td>
                    {c.sujet.titre}
                  </td>
                  <td>
                    {c.candidat.cne}
                  </td>
                  <td>
                    {c.candidat.nom}{" "}{c.candidat.prenom}
                  </td>
                  <td>
                    {" "}{c.dateDiposeDossier}{" "}
                  </td>
                  <td>
                    {c.sujet.directeur}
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
    </app-pole-inscription>
  );
}
