// Port de src/app/core/directeur-labo/components/candidats/candidats.component.{ts,html,css} (Angular, CandidatsComponent)
// Sélecteur Angular : app-candidats — élément hôte reproduit ci-dessous.
import { ng } from '../../../../utils/ng';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCandidats } from '../../../../services/labo/operationsService';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function Candidats({ className, ...hostAttrs }) {
  const navigate = useNavigate();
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
    getCandidats(offset)
      .then(d => {
        setCandidats(d.results);
      })
      .finally(() => setLoading(false));
  };
  // router.navigate(['candidat/profil', { id }]) : « /candidat/profil;id=… » (route inexistante -> 404)
  const voirProfile = c => {
    navigate('/candidat/profil;id=' + c.candidat.id);
  };

  return (
    <app-candidats className={className} {...hostAttrs}>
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
              </tr>
            </thead>
            <tbody>
              {(candidats)?.map((c, i) => (
                <tr key={i}>
                  <td>
                    <button className="btn btn-light text-primary" type="button" onClick={() => { voirProfile(c) }}>
                      {c.candidat.cne}
                    </button>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {(candidats.length > 0) && (
          <Offsetpagination itemsCount={itemsCount} itemsPerPage={50} indexChange={($event) => { onIndexChange($event) }} />
        )}
      </div>
    </app-candidats>
  );
}
