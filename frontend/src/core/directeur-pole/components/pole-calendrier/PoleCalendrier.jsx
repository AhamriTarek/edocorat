// Port de src/app/core/directeur-pole/components/pole-calendrier/pole-calendrier.component.{ts,html,css} (Angular, PoleCalendrierComponent)
// Sélecteur Angular : app-pole-calendrier — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { fetchCalendrier, updateCalendrier } from '../../../../services/pole/poleServices';
import Alert from '../../../../shared/components/alert/Alert';

export default function PoleCalendrier({ className, ...hostAttrs }) {
  const [alertData, setAlertData] = useState({ message: "S'il vous plaît, attendez", type: 'loading' });
  const [calendrierData, setCalendrierData] = useState(undefined);
  const toujours = true; // le template Angular utilise *ngIf="true"

  // ngOnInit
  useEffect(() => {
    let cancelled = false;
    let timer;
    fetchCalendrier()
      .then(data => {
        if (cancelled) return;
        setCalendrierData(data);
        setAlertData(undefined);
      })
      .catch(() => {
        if (cancelled) return;
        setAlertData({ message: 'Erreur lors de la récupération des données', type: 'error' });
      })
      .finally(() => {
        if (cancelled) return;
        timer = setTimeout(() => setAlertData(undefined), 3000);
      });
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  const onConfirmerClicked = calendrierId => {
    const dateDebut = document.getElementById('date-debut-' + calendrierId);
    const dateFin = document.getElementById('date-fin-' + calendrierId);
    setAlertData({ message: 'Traitement de la mise à jour du calendrier', type: 'loading' });
    updateCalendrier(calendrierId, dateDebut.value, dateFin.value)
      .then(() => setAlertData({ message: 'Mis à jour avec succés', type: 'success' }))
      .catch(() => setAlertData({ message: 'Mis à jour avec succés', type: 'error' }))
      .finally(() => setTimeout(() => { setAlertData(undefined); }, 3000));
  };

  return (
    <app-pole-calendrier className={className} {...hostAttrs}>
      <Alert data={alertData} />
      {(toujours) && (
        <div className="container col-lg-12" style={{ marginTop: "30px" }}>
          {(calendrierData)?.map((c, i) => (
            <div key={i} className="accordion" id="accordionPanelsStayOpenExample">
              <div className="accordion-item">
                <h2 className="accordion-header" id={c.id}>
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={'#panelsStayOpen-'+c.id} aria-expanded="false" aria-controls={'panelsStayOpen-'+c.id}>
                    {" "}{c.action}{": "}
                  </button>
                </h2>
                <div className="accordion-collapse collapse" id={'panelsStayOpen-'+c.id} aria-labelledby="panelsStayOpen-headingOne">
                  <div className="accordion-body">
                    <form className="row g-3 calendrier-form" data-id-prof="$ prof.idProfesseur " data-id-calendrier="1" onSubmit={($event) => { $event.preventDefault(); }} noValidate>
                      <div className="col-auto">
                        <input className="form-control-plaintext" type="text" readOnly id="d1" value="De" />
                      </div>
                      <div className="col-auto">
                        <input className="form-control" type="date" name="dateDebut" id={'date-debut-'+c.id} defaultValue={c.dateDebut} required />
                      </div>
                      <div className="col-auto">
                        <input className="form-control-plaintext" type="text" readOnly id="a1" value="à" />
                      </div>
                      <div className="col-auto">
                        <input className="form-control" type="date" name="dateFin" id={'date-fin-'+c.id} defaultValue={c.dateFin} required />
                      </div>
                      <div className="col-auto">
                        <button className="btn btn-primary mb-3" onClick={() => { onConfirmerClicked(c.id) }}>
                          {" Confirmer "}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </app-pole-calendrier>
  );
}
