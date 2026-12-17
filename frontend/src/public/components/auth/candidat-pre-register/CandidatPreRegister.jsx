// Port de src/app/public/components/auth/candidat-pre-register/candidat-pre-register.component.{ts,html,css} (Angular, CandidatPreRegisterComponent)
// Sélecteur Angular : app-candidat-pre-register — élément hôte reproduit ci-dessous.

import { useNavigate } from 'react-router-dom';
import { clearCredentials } from '../../../../services/authService';
import { saveRegistrationDraft } from '../../../../services/public/auth/registrationDraft';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../../shared/forms/ngForms';
export default function CandidatPreRegister({ className, ...hostAttrs }) {
  const navigate = useNavigate();
  const form = useFormGroup(() => new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    nom: new FormControl('', [Validators.required]),
    prenom: new FormControl('', [Validators.required]),
  }));

  const onSubmit = () => {
    if (!form.valid) return;
    const registrationData = {
      email: form.get('email').value.trim(),
      nom: form.get('nom').value.trim(),
      prenom: form.get('prenom').value.trim(),
    };
    clearCredentials();
    saveRegistrationDraft(registrationData);
    navigate('/home/candidat/register');
  };

  return (
    <app-candidat-pre-register className={className} {...hostAttrs}>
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
            <label className="form-label font-weight-bold fs-3" htmlFor="prenom">
              <i className="bi bi-person-lines-fill"></i>
              {" Prenom"}
            </label>
            <input className="form-control" type="text" name="prenom" {...form.bind("prenom", { type: "text" })} id="prenom" placeholder="Prenom" />
          </div>
          <div className="col-5 m-auto form-group mt-3">
            <input className="btn btn-outline-primary" type="submit" value="Continuer l'inscription" disabled={!form.valid} />
          </div>
        </div>
      </form>
    </app-candidat-pre-register>
  );
}
