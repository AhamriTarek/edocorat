// Port de src/app/core/professeur/components/prof-commission/prof-commission.component.{ts,html,css} (Angular, ProfCommissionComponent)
// Sélecteur Angular : [app-prof-commission] — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import NgbModal from '../../../../shared/ngb/NgbModal';
import { getAllResultats, notifierCommission, updateExaminer, getCommissions as fetchCommissions } from '../../../../services/professeur/operationsService';
import Alert from '../../../../shared/components/alert/Alert';

export default function ProfCommission({ as: Host = 'div', className, ...hostAttrs }) {
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [commissions, setCommissions] = useState([]);
  // Ajouts demandés par la spécification : examiner (notes, décision) et notifier les candidats d'une commission
  const [examen, setExamen] = useState(null); // { commission, lignes }
  const DECISIONS = ['Liste principale', "Liste d'attente", 'Rejeter', 'Absent'];

  const ouvrirExamen = c => {
    setAlert({ type: 'loading', message: 'loading' });
    getAllResultats()
      .then(res => {
        setExamen({ commission: c, lignes: res.results.filter(e => e.commission === c.id).map(e => ({ ...e })) });
        setAlert(undefined);
      })
      .catch(() => { setAlert({ type: 'error', message: 'error' }); setTimeout(() => setAlert(undefined), 3000); });
  };
  const majLigne = (id, champ, valeur) => setExamen(x => ({ ...x, lignes: x.lignes.map(l => (l.id === id ? { ...l, [champ]: valeur } : l)) }));
  const enregistrer = l => {
    setAlert({ type: 'loading', message: 'loading' });
    updateExaminer(l.id, { noteDossier: l.noteDossier, noteEntretien: l.noteEntretien, decision: l.decision ?? '' })
      .then(() => setAlert({ type: 'success', message: 'enregistré avec succès' }))
      .catch(err => setAlert({ type: 'error', message: err?.error?.detail || 'error' }))
      .finally(() => setTimeout(() => setAlert(undefined), 3000));
  };
  const notifier = (c, type) => {
    setAlert({ type: 'loading', message: 'loading' });
    notifierCommission(c.id, type)
      .then(r => setAlert({ type: 'success', message: r.notified + ' candidat(s) notifié(s)' }))
      .catch(err => setAlert({ type: 'error', message: err?.error?.detail || 'error' }))
      .finally(() => setTimeout(() => setAlert(undefined), 3000));
  };

  // ngOnInit -> getCommissions()
  useEffect(() => {
    let cancelled = false;
    let timer;
    fetchCommissions()
      .then(data => {
        if (cancelled) return;
        setCommissions(data);
        setAlert({ type: 'success', message: 'success' });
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

  return (
    <Host app-prof-commission="" className={className} {...hostAttrs}>
      <Alert data={alert} />
      {/* <app-alert *ngIf="loading" [data]="alert"></app-alert> */}
      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th className="w-7" scope="col">
                  Date
                </th>
                <th className="w-23" scope="col">
                  Lieu
                </th>
                <th className="w-7" scope="col">
                  heure
                </th>
                <th className="w-23" scope="col">
                  membres
                </th>
                <th className="23" scope="col">
                  examiner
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
                      {(c.participants)?.map((p, i) => (
                        <li key={i}>
                          {p.nom}{" "}{p.prenom}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    PV de la comission
                    <div className="mt-2 d-flex flex-wrap gap-1">
                      <button className="btn btn-primary btn-sm" type="button" onClick={() => ouvrirExamen(c)}>
                        <i className="bi bi-pencil-square"></i>
                        {" examiner "}
                      </button>
                      <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => notifier(c, 'COMMISSION')}>
                        <i className="bi bi-bell"></i>
                        {" convoquer "}
                      </button>
                      <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => notifier(c, 'RESULTAT')}>
                        <i className="bi bi-megaphone"></i>
                        {" publier les résultats "}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <NgbModal show={!!examen} size="xl" ariaLabelledBy="modal-basic-title" onClose={() => setExamen(null)} onDismiss={() => setExamen(null)}>
        {modal => (
          <>
            <div className="modal-header">
              <h5 className="modal-title" id="modal-basic-title">
                {"Examiner — commission du "}{examen?.commission.dateCommission}{" ("}{examen?.commission.lieu}{")"}
              </h5>
            </div>
            <div className="modal-body">
              <table className="table table-align-middle table-sm">
                <thead>
                  <tr className="table-primary">
                    <th scope="col">CNE</th>
                    <th scope="col">Candidat</th>
                    <th scope="col">Sujet</th>
                    <th scope="col">Note dossier</th>
                    <th scope="col">Note entretien</th>
                    <th scope="col">Décision</th>
                    <th scope="col">action</th>
                  </tr>
                </thead>
                <tbody>
                  {(examen?.lignes ?? []).map(l => (
                    <tr key={l.id}>
                      <td>{l.cne}</td>
                      <td>{l.candidat.nom}{" "}{l.candidat.prenom}</td>
                      <td>{l.sujet.titre}</td>
                      <td><input className="form-control form-control-sm" type="number" min="0" max="20" step="0.25" value={l.noteDossier ?? 0} onChange={e => majLigne(l.id, 'noteDossier', e.target.value)} /></td>
                      <td><input className="form-control form-control-sm" type="number" min="0" max="20" step="1" value={l.noteEntretien ?? 0} onChange={e => majLigne(l.id, 'noteEntretien', e.target.value)} /></td>
                      <td>
                        <select className="form-select form-select-sm" value={l.decision ?? ''} onChange={e => majLigne(l.id, 'decision', e.target.value)}>
                          <option value="">—</option>
                          {DECISIONS.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </td>
                      <td><button className="btn btn-primary btn-sm" type="button" onClick={() => enregistrer(l)}>enregistrer</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {(examen?.lignes ?? []).length === 0 && <p className="text-muted">Aucun candidat à examiner dans cette commission.</p>}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" type="button" onClick={() => modal.dismiss('Cross click')}>
                {" fermer "}
              </button>
            </div>
          </>
        )}
      </NgbModal>
    </Host>
  );
}
