// Port de src/app/public/components/auth/scolarite-login/scolarite-login.component.{ts,html,css} (Angular, ScolariteLoginComponent)
// Sélecteur Angular : app-scolarite-login — élément hôte reproduit ci-dessous.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslate } from '../../../../i18n';
import { loginScolarite } from '../../../../services/authService';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../../shared/forms/ngForms';
import { ng } from '../../../../utils/ng';

export default function ScolariteLogin({ className, ...hostAttrs }) {
  const { t } = useTranslate();
  const navigate = useNavigate();
  const form = useFormGroup(() => new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  }));
  const [showLoading, setShowLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorText, setErrorText] = useState('');

  const onSubmit = () => {
    setShowLoading(true);
    loginScolarite(form.get('username').value, form.get('password').value)
      .then(() => {
        setShowError(false);
        navigate('/scolarite');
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
    <app-scolarite-login className={className} {...hostAttrs}>
      {(showError) && (
        <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3">
          {" "}{errorText}{" "}
        </h5>
      )}
      <form onSubmit={($event) => { $event.preventDefault(); onSubmit() }} noValidate>
        <div className="container-fluid">
          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3">
            <label className="form-label font-weight-bold fs-3" htmlFor="username">
              <i className="bi bi-envelope"></i>
              {" "}{t("auth.login.nom_utilisateur")}
            </label>
            <input className="form-control" id="username" type="username" {...form.bind("username", { type: "username" })} name="username" placeholder={` ${ng(t('auth.login.nom_utilisateur'))}`} />
          </div>
          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3">
            <label className="form-label font-weight-bold fs-3" htmlFor="password">
              <i className="bi bi-key"></i>
              {" "}{t("auth.login.mot_de_passe")}
            </label>
            <input className="form-control mb-3" id="password" type="password" {...form.bind("password", { type: "password" })} name="password" placeholder={` ${ng(t('auth.login.mot_de_passe'))}`} />
            {(!showLoading) && (
              <input className="btn btn-outline-primary" type="submit" disabled={!form.valid} value={`${ng(t('auth.login.login'))}`} />
            )}
          </div>
          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3">
            {(showLoading) && (
              <h4>
                <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
              </h4>
            )}
          </div>
        </div>
      </form>
    </app-scolarite-login>
  );
}
