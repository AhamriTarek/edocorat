// Port de src/app/public/components/auth/candidat-recovery/candidat-recovery.component.{ts,html,css} (Angular, CandidatRecoveryComponent)
// Sélecteur Angular : app-candidat-recovery — élément hôte reproduit ci-dessous.
import { useState } from 'react';
import { requestPasswordReset } from '../../../../services/public/auth/passwordRecoveryService';
import { Validators, formBuilder, useFormGroup } from '../../../../shared/forms/ngForms';
import NgLink from '../../../../shared/router/NgLink';

export default function CandidatRecovery({ className, ...hostAttrs }) {
  const [requesting, setRequesting] = useState(false);
  const [requestSuccessful, setRequestSuccessful] = useState(undefined);
  const form = useFormGroup(() => formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
  }));

  const onSubmit = () => {
    setRequesting(true);
    requestPasswordReset(form.get('email').value)
      .then(successful => {
        if (successful) {
          setRequestSuccessful(true);
          return;
        }
        setRequestSuccessful(false);
      })
      .finally(() => setRequesting(false));
  };

  return (
    <app-candidat-recovery className={className} {...hostAttrs}>
      <div className="container padding-bottom-3x mb-2 mt-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="forgot">
              <h3 className="text-center text-primary fw-bold my-3">
                <i className="bi bi-unlock"></i>
                {" Récupération de mot de passe "}
              </h3>
              <p className="my-3">
                {" En suivant ces étapes , vous arriverez a récupérer votre mot de passe "}
              </p>
              <ul className="list-group">
                <li className="list-group-item">
                  <span className="text-primary text-medium">
                    {"1. "}
                  </span>
                  {" Entrer votre adresse mail. "}
                </li>
                <li className="list-group-item">
                  <span className="text-primary text-medium">
                    {"2. "}
                  </span>
                  {" étape 2 .... "}
                </li>
                <li className="list-group-item">
                  <span className="text-primary text-medium">
                    {"3. "}
                  </span>
                  {"étape 3 "}
                </li>
              </ul>
            </div>
            {(requestSuccessful === undefined) && (
              <form className="card mt-4" onSubmit={($event) => { $event.preventDefault(); onSubmit() }} noValidate>
                <div className="card-body">
                  <div className="form-group">
                    <label className="text-primary fw-bold my-3" htmlFor="email-for-pass">
                      Votre adresse email
                    </label>
                    <input className="form-control" id="email-for-pass" type="email" {...form.bind("email", { type: "email" })} name="email" readOnly={requesting} />
                    <small className="form-text text-muted">
                      {"Veuillez utiliser l'adresse email que vous avez utilisez pendant l'inscription"}
                    </small>
                  </div>
                </div>
                <div className="card-footer d-flex justify-content-between align-items-center">
                  <NgLink as="button" routerLink={"/home/candidat/login"} className="btn btn-primary">
                    {" revenir vers se connecter "}
                  </NgLink>
                  {(!requesting) && (
                    <button className="btn btn-primary" disabled={!form.valid}>
                      {" confirmer "}
                    </button>
                  )}
                  {(requesting) && (
                    <h4>
                      <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
                    </h4>
                  )}
                </div>
              </form>
            )}
            {(requestSuccessful) && (
              <div className="card mt-4">
                <div className="card-body">
                  <h5 className="card-title text-primary">
                    {" Demande de réinitialisation du mot de passe effectuée avec succès "}
                  </h5>
                  <p>
                    {" Un e-mail a été envoyé à votre compte de messagerie. Cliquez sur le lien dans l'e-mail pour procéder à la réinitialisation du mot de passe. N'oubliez pas de vérifier vos spams si vous ne trouvez pas l'e-mail dans votre boîte de réception. "}
                  </p>
                </div>
              </div>
            )}
            {(requestSuccessful === false) && (
              <div className="card mt-4">
                <div className="card-body">
                  <h5 className="card-title text-danger">
                    {" Erreur lors de la demande de réinitialisation du mot de passe "}
                  </h5>
                  <p>
                    {" Une erreur s'est produite lors de la demande de réinitialisation du mot de passe. Assurez-vous que l'adresse e-mail fournie est associée à un compte candidat. Si tout va bien de votre côté, veuillez réessayer plus tard. "}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </app-candidat-recovery>
  );
}
