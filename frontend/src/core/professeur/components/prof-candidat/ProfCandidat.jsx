// Port de src/app/core/professeur/components/prof-candidat/prof-candidat.component.{ts,html,css} (Angular, ProfCandidatComponent)
// Sélecteur Angular : app-prof-candidat — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onMediaLinkClick } from '../../../../services/mediaDownload';
import { getCandidats } from '../../../../services/professeur/candidatProfService';
import Alert from '../../../../shared/components/alert/Alert';
import Offsetpagination from '../../../../shared/components/offsetpagination/Offsetpagination';

export default function ProfCandidat({ className, ...hostAttrs }) {
  const navigate = useNavigate();
  const [candidats_, setCandidats_] = useState([]);
  const [alert, setAlert] = useState({ type: 'loading', message: 'loading' });
  const [loading, setLoading] = useState(false);
  const [itemsCount, setItemsCount] = useState(undefined);

  // ngOnInit
  useEffect(() => {
    let cancelled = false;
    let timer;
    getCandidats()
      .then(x => {
        if (cancelled) return;
        setLoading(true);
        setCandidats_(x.results);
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
    getCandidats(offset)
      .then(d => {
        setCandidats_(d.results);
      })
      .finally(() => setLoading(false));
  };

  // router.navigate(['candidat/profil', { id }]) : URL « /candidat/profil;id=… » (route inexistante -> page 404)
  const voirProfile = c => {
    navigate('/candidat/profil;id=' + c.candidat.id);
  };
  // le template Angular lit « candidats », propriété absente du composant (erreur à l'exécution dans
  // l'Angular : la pagination n'est jamais affichée) : liste vide pour obtenir le même rendu
  const candidats = [];

  return (
    <app-prof-candidat className={className} {...hostAttrs}>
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
                <th className="w-10">
                  Cne
                </th>
                <th className="w-20">
                  Candidat
                </th>
                <th className="w-40">
                  Sujet
                </th>
                <th className="w-30">
                  Projet de thèse
                </th>
              </tr>
            </thead>
            <tbody>
              {(candidats_)?.map((c, i) => (
                <tr key={i}>
                  <td className="fs-bold text-primary">
                    <button className="btn btn-light text-primary" type="button" onClick={() => { voirProfile(c) }}>
                      {c.candidat.cne}
                    </button>
                  </td>
                  <td>
                    {c.candidat.prenom}{" "}{c.candidat.nom}
                  </td>
                  <td>
                    {c.sujet.titre}
                  </td>
                  <td>
                    {(c.pathFile) && (
                      <a className="btn btn-primary" target="_blank" href={c.pathFile} download="pathFile" onClick={onMediaLinkClick(c.pathFile)}>
                        <i className="bi bi-cloud-download text-light"></i>
                        {" télécharger "}
                      </a>
                    )}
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
    </app-prof-candidat>
  );
}
