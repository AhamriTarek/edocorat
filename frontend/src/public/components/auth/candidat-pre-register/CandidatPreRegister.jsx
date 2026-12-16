// Port de src/app/public/components/auth/candidat-pre-register/candidat-pre-register.component.{ts,html,css} (Angular, CandidatPreRegisterComponent)
// Sélecteur Angular : app-candidat-pre-register — élément hôte reproduit ci-dessous.

import { useState } from 'react';
import { makeConfirmationEmailRequest } from '../../../../services/public/auth/preRegisterService';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../../shared/forms/ngForms';
export default function CandidatPreRegister({ className, ...hostAttrs }) {
  const [errorText, setErrorText] = useState(undefined);
  const [showEmailConfMsg, setShowEmailConfMsg] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const form = useFormGroup(() => new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    nom: new FormControl('', [Validators.required]),
    prenom: new FormControl('', [Validators.required]),
  }));

  const onSubmit = () => {
    setErrorText(undefined);
    setShowError(false);
    setShowLoading(true);
    makeConfirmationEmailRequest(form.get('email').value, form.get('nom').value, form.get('prenom').value).then(
      () => {
        setShowEmailConfMsg(true);
        setShowLoading(false); // complete
      },
      error => {
        if (error.status === 400) {
          setErrorText(
            "Une erreur s'est produite lors de l'exécution de la demande. Il est possible qu'un compte soit déjà lié aux informations fournies",
          );
        } else {
          setErrorText(
            "Une erreur s'est produite lors de la communication avec notre serveur.Réessayez plus tard. Désolé pour le dérangement",
          );
        }
        setShowError(true);
        setShowLoading(false);
      },
    );
  };

  return (
    <app-candidat-pre-register className={className} {...hostAttrs}>
      {(!showEmailConfMsg) && (
        <div>
          {(showError) && (
            <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3">
              {" "}{errorText}{" "}
            </h5>
          )}
          <form onSubmit={($event) => { $event.preventDefault(); onSubmit() }} noValidate>
            <div className="container-fluid mt-5">
              <h3 className="text-center">
                {"S'inscrire"}
              </h3>
              <div className="col-5 m-auto form-group mt-3">
                <label className="form-label font-weight-bold fs-3" htmlFor="email">
                  <i className="bi bi-envelope"></i>
                  {" Email"}
                </label>
                <input className="form-control" type="email" name="email" {...form.bind("email", { type: "email" })} id="email" placeholder="Email" />
              </div>
              <div className="col-5 m-auto form-group mt-3">
                <label className="form-label font-weight-bold fs-3" htmlFor="nom">
                  <i className="bi bi-person-lines-fill"></i>
                  {" Nom"}
                </label>
                <input className="form-control" type="text" name="nom" {...form.bind("nom", { type: "text" })} id="nom" placeholder="Nom" />
              </div>
              <div className="col-5 m-auto form-group mt-3">
                <label className="form-label font-weight-bold fs-3" htmlFor="nom">
                  <i className="bi bi-person-lines-fill"></i>
                  {" Prenom"}
                </label>
                <input className="form-control" type="text" name="prenom" {...form.bind("prenom", { type: "text" })} id="prenom" placeholder="Prenom" />
              </div>
              <div className="col-5 m-auto form-group mt-3">
                {(!showLoading) && (
                  <input className="btn btn-outline-primary" type="submit" value="S'inscrire" disabled={!form.valid} />
                )}
                {(showLoading) && (
                  <h5 className="text-primary">
                    <img width="300" height="100" src="/assets/images/connexion/loading.webp" />
                  </h5>
                )}
              </div>
            </div>
          </form>
        </div>
      )}
      {(showEmailConfMsg) && (
        <div className="col-5 m-auto" style={{ height: "73vh" }}>
          <h3 className="mb-3 text-success">
            confirmez votre email
          </h3>
          <h6>
            {" Pour procéder à votre inscription, un e-mail de confirmation a été envoyé à votre adresse e-mail. Assurez-vous de vérifier votre dossier spam au cas où vous ne le trouveriez pas dans votre boîte de réception. Le lien de vérification est valide pendant 30 minutes. Vous pouvez fermer cette page. "}
          </h6>
        </div>
      )}
    </app-candidat-pre-register>
  );
}
