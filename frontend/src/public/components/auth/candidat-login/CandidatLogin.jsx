// Port de src/app/public/components/auth/candidat-login/candidat-login.component.{ts,html,css} (Angular, CandidatLoginComponent)
// Sélecteur Angular : app-candidat-login — élément hôte reproduit ci-dessous.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CandidatLogin.css';
import { useTranslate } from '../../../../i18n';
import { loginCandidat } from '../../../../services/authService';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../../shared/forms/ngForms';
import NgLink from '../../../../shared/router/NgLink';
import { ng } from '../../../../utils/ng';

export default function CandidatLogin({ className, ...hostAttrs }) {
  const { t } = useTranslate();
  const navigate = useNavigate();
  const form = useFormGroup(() => new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  }));
  const [showLoading, setShowLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorText, setErrorText] = useState('');

  const onSubmit = () => {
    setShowLoading(true);
    loginCandidat(form.get('email').value, form.get('password').value)
      .then(() => {
        setShowError(false);
        navigate('/candidat');
      })
      .catch(err => showErrorModal(err))
      .finally(() => setShowLoading(false));
  };

  const showErrorModal = message => {
    // better impl will be provided later.
    setShowError(true);
    setErrorText(message);
  };

  return (
    <app-candidat-login className={className} {...hostAttrs}>
      {(showError) && (
        <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3" _ngcontent-pub-candidat-login="">
          {errorText}
        </h5>
      )}
      <form onSubmit={($event) => { $event.preventDefault(); onSubmit() }} noValidate _ngcontent-pub-candidat-login="">
        <div className="container-fluid" _ngcontent-pub-candidat-login="">
          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3" _ngcontent-pub-candidat-login="">
            <label className="form-label font-weight-bold fs-3" htmlFor="email" _ngcontent-pub-candidat-login="">
              <i className="bi bi-envelope" _ngcontent-pub-candidat-login=""></i>
              {" "}{t('auth.login.email')}
            </label>
            <input className="form-control" id="email" type="email" {...form.bind("email", { type: "email" })} name="email" placeholder={` ${ng(t('auth.login.email'))}`} _ngcontent-pub-candidat-login="" />
          </div>
          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3" _ngcontent-pub-candidat-login="">
            <label className="form-label font-weight-bold fs-3" htmlFor="password" _ngcontent-pub-candidat-login="">
              <i className="bi bi-key" _ngcontent-pub-candidat-login=""></i>
              {" "}{t('auth.login.mot_de_passe')}
            </label>
            <input className="form-control mb-3" id="password" type="password" {...form.bind("password", { type: "password" })} name="password" placeholder={` ${ng(t('auth.login.mot_de_passe'))}`} _ngcontent-pub-candidat-login="" />
            {(!showLoading) && (
              <input className="btn btn-outline-primary" type="submit" disabled={!form.valid} value={`${ng(t('auth.login.login'))}`} _ngcontent-pub-candidat-login="" />
            )}
          </div>
          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3" _ngcontent-pub-candidat-login="">
            {(showLoading) && (
              <h4 _ngcontent-pub-candidat-login="">
                <img src="/assets/images/connexion/loading.webp" width="300" height="100" _ngcontent-pub-candidat-login="" />
              </h4>
            )}
            <div className="my-3 d-flex justify-content-between align-items-center" _ngcontent-pub-candidat-login="">
              <div _ngcontent-pub-candidat-login="">
                <NgLink as="a" routerLink={"/home/candidat/pre-register"} className="btn btn-primary" _ngcontent-pub-candidat-login="">
                  <i className="bi bi-box-arrow-right" _ngcontent-pub-candidat-login=""></i>
                  {" "}{t('auth.login.inscription')}
                </NgLink>
              </div>
              <div _ngcontent-pub-candidat-login="">
                <NgLink as="a" routerLink={"/home/candidat/recover_password"} className="btn btn-primary" _ngcontent-pub-candidat-login="">
                  récupérer mon mot de passe
                </NgLink>
              </div>
            </div>
          </div>
        </div>
      </form>
    </app-candidat-login>
  );
}
