// Port de src/app/public/components/connexion/connexion.component.{ts,html,css} (Angular, ConnexionComponent)
// Sélecteur Angular : app-connexion — élément hôte reproduit ci-dessous.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Connexion.css';
import { USE_MOCK } from '../../../config/env';
import { loginProfessor } from '../../../services/authService';
import { signInWithGoogle } from '../../../services/googleAuth';
import { useTranslate } from '../../../i18n';
import NgLink from '../../../shared/router/NgLink';

export default function Connexion({ className, ...hostAttrs }) {
  const { t } = useTranslate();
  const navigate = useNavigate();
  const [showLoading, setShowLoading] = useState(false);
  const [showProfAuthError, setShowProfAuthError] = useState(false);

  // socialAuthService.signIn(GoogleLoginProvider.PROVIDER_ID) ; en mode démo : jeton fictif
  // « demo:<rôle> », vérifié par le faux backend (src/mocks) qui renvoie les groupes du rôle.
  const signIn = role => (USE_MOCK ? Promise.resolve({ idToken: `demo:${role}` }) : signInWithGoogle());

  const loginProf = (role = 'professeur') => {
    setShowLoading(true);
    setShowProfAuthError(false);
    signIn(role)
      .then(authUser => {
        if (authUser) {
          loginProfessor(authUser.idToken)
            .then(() => {
              navigate('/professeur');
            })
            .catch(() => {
              setShowProfAuthError(true);
            });
        }
      })
      .finally(() => setShowLoading(false));
  };
  // Directeur de pôle / directeur de CED : aucun traitement dans l'Angular ; mode démo uniquement.
  const demoOnly = role => (USE_MOCK ? () => loginProf(role) : undefined);

  return (
    <app-connexion className={className} {...hostAttrs}>
      <div className="my-3" _ngcontent-pub-connexion="">
        {(showLoading) && (
          <div className="loadingModal" _ngcontent-pub-connexion="">
            <div className="modalContent" _ngcontent-pub-connexion="">
              <h3 className="text-primary" _ngcontent-pub-connexion="">
                Authentification en cours
              </h3>
              <p _ngcontent-pub-connexion="">
                {" Après vous être connecté avec Google, nous devons vérifier que vous êtes un professeur. Veuillez patienter, vous serez bientôt redirigé si tout se passe bien. "}
              </p>
            </div>
          </div>
        )}
        {(showProfAuthError) && (
          <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3 m-3" _ngcontent-pub-connexion="">
            {" Un professeur avec le compte Google choisi n'existe pas. "}
          </h5>
        )}
        <div className="row m-3" _ngcontent-pub-connexion="">
          <div className="col-sm-12 col-lg-6 d-flex justify-content-center align-items-center" _ngcontent-pub-connexion="">
            <div className="container col-12" _ngcontent-pub-connexion="">
              <img className="img-fluid img-thumbnail" src="/assets/images/ced/team4.JPG" alt="" _ngcontent-pub-connexion="" />
              <div className="overlay" _ngcontent-pub-connexion="">
                <h3 _ngcontent-pub-connexion="">
                  {t('connexion.equipe')}{" "}
                  <span style={{ fontSize: "7px" }} _ngcontent-pub-connexion="">
                    {t('connexion.orientation')}
                  </span>
                </h3>
                <ul className="list-group" _ngcontent-pub-connexion="">
                  <li className="list-group-item fw-bold" _ngcontent-pub-connexion="">
                    <a href="https://www.linkedin.com/in/alaeddine-yaden-940405237/" blank="" _ngcontent-pub-connexion="">
                      {t('connexion.Alae_eddine')}{" "}
                    </a>
                    <span className="text-color" _ngcontent-pub-connexion="">
                      {" ex-USMBA "}
                    </span>
                  </li>
                  <li className="list-group-item fw-bold" _ngcontent-pub-connexion="">
                    <a href="https://www.linkedin.com/in/anouar-bakouch-7b4204155/" blank="" _ngcontent-pub-connexion="">
                      {" "}{t('connexion.Anouar_bakouch')}{" "}
                    </a>
                    <span className="text-color" _ngcontent-pub-connexion="">
                      (ENSAM-R) ex-USMBA
                    </span>
                  </li>
                  <li className="list-group-item fw-bold" _ngcontent-pub-connexion="">
                    {t('connexion.Abdelali_ibriz')}
                    <span className="text-primary" _ngcontent-pub-connexion="">
                      {" Directeur du Pôle de digitalisation "}
                    </span>
                  </li>
                  <li className="list-group-item fw-bold" _ngcontent-pub-connexion="">
                    <a href="https://www.linkedin.com/in/kelvin-clark-owusu-3b6778194/" blank="" _ngcontent-pub-connexion="">
                      {t('connexion.Kelvin_Owusu')}{" "}
                    </a>
                    <span className="text-color" _ngcontent-pub-connexion="">
                      {"(ENSAM-R) ex-USMBA "}
                    </span>
                  </li>
                  <li className="list-group-item fw-bold" _ngcontent-pub-connexion="">
                    <a href="https://www.linkedin.com/in/mohammed-akram-ibriz-85030322b/" blank="" _ngcontent-pub-connexion="">
                      {" "}{t('connexion.Mohamed_Ibriz')}
                    </a>
                    <span className="text-color" _ngcontent-pub-connexion="">
                      {"(UVSQ) ex-USMBA "}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-sm-12 col-lg-6 d-flex flex-column justify-content-center align-items-between" _ngcontent-pub-connexion="">
            <div className="col m-3" _ngcontent-pub-connexion="">
              <NgLink as="button" routerLink={"/home/candidat/login"} className="btn btn-outline-primary" _ngcontent-pub-connexion="">
                <i className="bi bi-file-person" _ngcontent-pub-connexion=""></i>
                {" "}{t('connexion.candidat')}{" "}
              </NgLink>
            </div>
            <div className="col m-3" _ngcontent-pub-connexion="">
              <NgLink as="button" routerLink={"/home/scolarite/login"} className="btn btn-outline-primary" type="button" _ngcontent-pub-connexion="">
                <i className="bi bi-file-person" _ngcontent-pub-connexion=""></i>
                {" "}{t('connexion.scolarite')}{" "}
              </NgLink>
            </div>
            <div className="col m-3" _ngcontent-pub-connexion="">
              <button className="btn btn-outline-primary" type="button" onClick={() => { loginProf('professeur') }} _ngcontent-pub-connexion="">
                <i className="bi bi-file-person" _ngcontent-pub-connexion=""></i>
                {" "}{t('connexion.professeur')}{" "}
              </button>
            </div>
            <div className="col m-3" _ngcontent-pub-connexion="">
              <button className="btn btn-outline-primary" type="button" onClick={demoOnly('directeur_pole')} _ngcontent-pub-connexion="">
                <i className="bi bi-file-person" _ngcontent-pub-connexion=""></i>
                {" "}{t('connexion.directeur_pole')}{" "}
              </button>
            </div>
            <div className="col m-3" _ngcontent-pub-connexion="">
              <button className="btn btn-outline-primary" type="button" onClick={demoOnly('directeur_ced')} _ngcontent-pub-connexion="">
                <i className="bi bi-file-person" _ngcontent-pub-connexion=""></i>
                {" "}{t('connexion.directeur_ced')}{" "}
              </button>
            </div>
            <div className="col m-3" _ngcontent-pub-connexion="">
              <button className="btn btn-outline-primary" type="button" onClick={() => { loginProf('directeur_labo') }} _ngcontent-pub-connexion="">
                <i className="bi bi-file-person" _ngcontent-pub-connexion=""></i>
                {" "}{t('connexion.directeur_labo')}{" "}
              </button>
            </div>
          </div>
        </div>
      </div>
    </app-connexion>
  );
}
