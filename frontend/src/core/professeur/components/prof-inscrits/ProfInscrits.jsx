// Port de src/app/core/professeur/components/prof-inscrits/prof-inscrits.component.{ts,html,css} (Angular, ProfInscritsComponent)
// Sélecteur Angular : app-prof-inscrits — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { getMesInscrits } from '../../../../services/professeur/operationsService';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function ProfInscrits({ className, ...hostAttrs }) {
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [loading, setLoading] = useState(true);
  const [itemsCount, setItemsCount] = useState(undefined);
  const [inscriptions, setInscriptions] = useState([]);

  // ngOnInit
  useEffect(() => {
    let cancelled = false;
    let timer;
    getMesInscrits()
      .then(x => {
        if (cancelled) return;
        setLoading(false);
        setInscriptions(x.results);
        setItemsCount(x.count);
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        if (cancelled) return;
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
        timer = setTimeout(() => setAlert(undefined), 3000);
      });
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  const onIndexChange = offset => {
    if (loading) return;
    setLoading(true);
    getMesInscrits(offset)
      .then(d => {
        setInscriptions(d.results);
      })
      .finally(() => setLoading(false));
  };

  return (
    <app-prof-inscrits className={className} {...hostAttrs}>
      <Alert data={alert} />
      {/* <app-alert *ngIf="loading" [data]="alert"></app-alert> */}
      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th className="w-7" scope="col">
                  cne
                </th>
                <th className="w-15" scope="col">
                  nom
                </th>
                <th className="w-13" scope="col">
                  prenom
                </th>
                <th className="w-43" scope="col">
                  axe | titre
                </th>
                {/* <th scope="col" class="w-13">action</th> */}
              </tr>
            </thead>
            <tbody>
              {(inscriptions)?.map((i, idx) => (
                <tr key={idx}>
                  <td>
                    {i.candidat.cne}
                  </td>
                  <td>
                    {i.candidat.nom}
                  </td>
                  <td>
                    {i.candidat.prenom}
                  </td>
                  <td>
                    {i.sujet.titre}
                  </td>
                  {/* <td> <button class="btn btn-primary modifier-btn" data-toggle="modal" data-target="#exampleModalCenter" (click)="fun(mymodal, i.sujet)" > Modifier le titre </button> </td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {(inscriptions.length > 0) && (
          <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} />
        )}
      </div>
      {/* Modal */}
      {/* <ng-template class="modal fade" tabindex="-1" role="dialog" #mymodal let-modal aria-hidden="true" > <div class="modal-dialog modal-dialog-centered w-100" role="document"> <div class="modal-content"> <div class="modal-header"> <h5 class="modal-title" id="exampleModalLongTitle"> Modification du titre </h5> </div> <div class="modal-body"> <form [formGroup]="form" (ngSubmit)="onClickSubmit()"> <label for="sujetTitre" class="mb-3">Titre</label> <textarea maxlength="500" type="text" class="form-control" id="sujetTitre" aria-describedby="emailHelp" placeholder="500 characters" formControlName="titre" ></textarea> <div class="modal-footer"> <button class="btn btn-secondary" data-dismiss="modal" (click)="modal.dismiss('Cross click')" type="button" > annuler </button> <button class="btn btn-primary btn-confirmer" (click)="modal.close('Save click')" [disabled]="form.invalid" type="submit" > confirmer </button> </div> </form> </div> </div> </div> </ng-template> */}
    </app-prof-inscrits>
  );
}
