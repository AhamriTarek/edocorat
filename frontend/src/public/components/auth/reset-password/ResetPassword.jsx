// Port de src/app/public/components/auth/reset-password/reset-password.component.{ts,html,css} (Angular, ResetPasswordComponent)
// Sélecteur Angular : app-reset-password — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { resetPassword } from '../../../../services/public/auth/passwordRecoveryService';
import { verifyToken } from '../../../../services/public/auth/registerService';
import { Validators, formBuilder, useFormGroup } from '../../../../shared/forms/ngForms';
import NgLink from '../../../../shared/router/NgLink';

// Validateur de groupe : les deux mots de passe doivent être identiques ({ NotEqual: true } sinon).
function ConfirmedValidator(controlName, matchingControlName) {
  return control => {
    const f = control.get(controlName);
    const matchF = control.get(matchingControlName);
    return f && matchF && f.value === matchF.value ? null : { NotEqual: true };
  };
}

export default function ResetPassword({ className, ...hostAttrs }) {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [isVerifyingToken, setIsVerifyingToken] = useState(!!token);
  const [tokenError, setTokenError] = useState(!token);
  const [data, setData] = useState(undefined);
  const [requesting, setRequesting] = useState(false);
  const [verifiedToken, setVerifiedToken] = useState(undefined);
  const [requestSuccessful, setRequestSuccessful] = useState(undefined);
  const form = useFormGroup(() => formBuilder.group(
    {
      pwd: ['', [Validators.required]],
      confPwd: ['', [Validators.required]],
    },
    { validators: ConfirmedValidator('pwd', 'confPwd') },
  ));

  // route.queryParams.subscribe(...) : vérifie le jeton à chaque changement de ?token=
  useEffect(() => {
    if (!token) return;
    verifyToken(token).then(
      d => {
        setData(d);
        setVerifiedToken(token);
        setIsVerifyingToken(false); // complete
      },
      () => {
        setTokenError(true);
        setIsVerifyingToken(false);
      },
    );
  }, [token]);

  const onSubmit = () => {
    setRequesting(true);
    resetPassword(form.get('pwd').value, verifiedToken)
      .then(success => {
        if (success) {
          setRequestSuccessful(true);
          return;
        }
        setRequestSuccessful(false);
      })
      .finally(() => setRequesting(false));
  };

  return (
    <app-reset-password className={className} {...hostAttrs}>
      {(isVerifyingToken) && (
        <div className="mt-4">
          {(isVerifyingToken) && (
            <div className="col-7 text-center m-auto p-3">
              <h5 className="text-primary">
                {"S'il vous plaît, attendez."}
              </h5>
              <h4>
                <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
              </h4>
            </div>
          )}
        </div>
      )}
      {(tokenError) && (
        <div className="col-7 text-center m-auto mt-4">
          <h4 className="text-light bg-danger p-3">
            {" Nous n'avons pas pu traiter votre demande. Mauvaise information reçue. "}
          </h4>
        </div>
      )}
      {(!isVerifyingToken && !tokenError && data && requestSuccessful === undefined) && (
        <div className="mt-4 card mx-4">
          <div className="card-body">
            <h5 className="card-title">
              {"Salut "}{data.nom}{" "}{data.prenom}!,
            </h5>
            <p>
              Procédez à la réinitialisation de votre mot de passe
            </p>
            <form onSubmit={($event) => { $event.preventDefault(); onSubmit() }} noValidate>
              <input className="form-control" type="password" name="pwd" {...form.bind("pwd", { type: "password" })} placeholder="Mot de passe" />
              <input className="form-control mt-2" type="password" name="confPwd" {...form.bind("confPwd", { type: "password" })} placeholder="Confirmer votre mot de passe" />
              {(form.errors?.['NotEqual'] && form.controls['confPwd'].touched) && (
                <p className="text-danger">
                  {" Les mots de passe ne correspondent pas "}
                </p>
              )}
              {(!requesting) && (
                <button className="btn btn-primary mt-2" disabled={!form.valid}>
                  {" Procéder "}
                </button>
              )}
              {(requesting) && (
                <h4>
                  <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
                </h4>
              )}
            </form>
          </div>
        </div>
      )}
      {(requestSuccessful) && (
        <div className="card m-4">
          <div className="card-body">
            <h5 className="card-title text-primary">
              {" Mot de passe réinitialisé avec succès. "}
            </h5>
            <NgLink as="button" routerLink={"/home/candidat/login"} className="btn btn-primary">
              {" Revenir vers se connecter "}
            </NgLink>
          </div>
        </div>
      )}
      {(requestSuccessful === false) && (
        <div className="card m-4">
          <div className="card-body">
            <h5 className="card-title text-danger">
              {" La réinitialisation du mot de passe n'a pas abouti. "}
            </h5>
            <p>
              {"Une erreur inconnue s'est produite, veuillez réessayer plus tard."}
            </p>
          </div>
        </div>
      )}
    </app-reset-password>
  );
}
