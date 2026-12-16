// Port de src/app/public/components/auth/candidat-register/candidat-register.component.{ts,html,css} (Angular, CandidatRegisterComponent)
// Sélecteur Angular : app-candidat-register — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { clearCredentials } from '../../../../services/authService';
import { getCountries } from '../../../../services/candidat/countriesService';
import { registerCandidat, verifyToken } from '../../../../services/public/auth/registerService';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../../shared/forms/ngForms';
import { ng } from '../../../../utils/ng';

export default function CandidatRegister({ className, ...hostAttrs }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  // constructeur : authService.clearCredentials()
  useState(() => clearCredentials());
  const [isVerifyingToken, setIsVerifyingToken] = useState(!!token);
  const [showTokenInvalid, setShowTokenInvalid] = useState(!token);
  const [showPasswordsMisMatch, setShowPasswordsMisMatch] = useState(false);
  const [preRegData, setPreRegData] = useState(undefined);
  const [showRegError, setShowRegError] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [_countries, setCountries] = useState(undefined);
  const form = useFormGroup(() => new FormGroup({
    password: new FormControl('', [Validators.required]),
    confPassword: new FormControl('', [Validators.required]),
    cin: new FormControl('', [Validators.required]),
    cne: new FormControl('', [Validators.required]),
    nomAr: new FormControl(''),
    prenomAr: new FormControl(''),
    dateN: new FormControl('', [Validators.required]),
    sex: new FormControl('', [Validators.required]),
    lieuN: new FormControl('', [Validators.required]),
    lieuNAr: new FormControl(''),
    adresse: new FormControl('', [Validators.required]),
    ville: new FormControl('', [Validators.required]),
    telCandidat: new FormControl('', [Validators.required]),
    nationalite: new FormControl('', [Validators.required]),
    sitFam: new FormControl('celebataire', [Validators.required]),
    handCap: new FormControl('non', [Validators.required]),
    thandCap: new FormControl('aucune'),
  }));

  // activeRoute.queryParams.subscribe(...) : vérification du jeton d'inscription
  useEffect(() => {
    if (!token) return;
    verifyToken(token).then(
      data => {
        setPreRegData(data);
        setIsVerifyingToken(false); // complete
      },
      () => {
        setShowTokenInvalid(true);
        setIsVerifyingToken(false);
      },
    );
  }, [token]);

  // if (!this.showTokenInvalid) : abonnement aux changements de confPassword (seulement avec un jeton)
  useEffect(() => {
    if (!token) return undefined;
    const sub = form.controls['confPassword'].valueChanges.subscribe({
      next: value => {
        if (value !== form.controls['password'].value) {
          setShowPasswordsMisMatch(true);
        } else {
          setShowPasswordsMisMatch(false);
        }
      },
    });
    return () => sub.unsubscribe();
  }, [form, token]);

  // ngOnInit
  useEffect(() => {
    getCountries().then(res => {
      setCountries(res.data);
    });
  }, []);

  const onSubmit = () => {
    if (showPasswordsMisMatch) return;
    const payload = {
      cne: form.controls['cne'].value,
      nom: preRegData?.nom,
      prenom: preRegData?.prenom,
      email: preRegData?.email,
      password: form.controls['password'].value,
      pays: form.controls['nationalite'].value,
      cin: form.controls['cin'].value,
      nomCandidatAr: form.controls['nomAr'].value,
      prenomCandidatAr: form.controls['prenomAr'].value,
      adresse: form.controls['adresse'].value,
      sexe: form.controls['sex'].value,
      villeDeNaissance: form.controls['lieuN'].value,
      villeDeNaissanceAr: form.controls['lieuNAr'].value,
      ville: form.controls['ville'].value,
      dateDeNaissance: form.controls['dateN'].value,
      typeDeHandiCape: form.controls['thandCap'].value,
      situationfamiliale: form.controls['sitFam'].value,
    };
    setIsRegistering(true);
    registerCandidat(payload)
      .then(() => {
        navigate('/home/candidat/login');
      })
      .catch(() => {
        setShowRegError(true);
      });
  };

  return (
    <app-candidat-register className={className} {...hostAttrs}>
      <div className="container h-100 my-3">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col-lg-11 col-xl-11">
            <div className="card text-black p-3">
              {(!isVerifyingToken && !showTokenInvalid) && (
                <div>
                  <form onSubmit={($event) => { $event.preventDefault(); onSubmit() }} noValidate>
                    <div className="row mb-3">
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="Email">
                          Email
                        </label>
                        <input className="form-control form-control-sm keyboardInput" type="email" name="email" id="email" disabled value={`${ng(preRegData?.email)}`} />
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="nom">
                          Nom
                        </label>
                        <input className="form-control form-control-sm" type="text" name="nom" id="nom" disabled value={`${ng(preRegData?.nom)}`} />
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="prenom">
                          Prenom
                        </label>
                        <input className="form-control form-control-sm" type="text" name="prenom" id="prenom" disabled value={`${ng(preRegData?.prenom)}`} />
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="password">
                          Mot de passe
                        </label>
                        <input className="form-control form-control-sm" type="password" name="password" id="password" {...form.bind("password", { type: "password" })} />
                      </div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="confPassword">
                          Confirmer mot de passe
                        </label>
                        <input className="form-control form-control-sm" type="password" name="confPassword" id="confPassword" {...form.bind("confPassword", { type: "password" })} />
                      </div>
                      {(showPasswordsMisMatch) && (
                        <p className="text-danger">
                          {" Les mots de passe ne correspondent pas "}
                        </p>
                      )}
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="cin">
                          CIN
                        </label>
                        <input className="form-control form-control-sm" type="text" name="cin" id="cin" {...form.bind("cin", { type: "text" })} />
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="cne">
                          CNE
                        </label>
                        <input className="form-control form-control-sm" type="text" name="cne" id="cne" {...form.bind("cne", { type: "text" })} />
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="nomAr">
                          Nom en arabe
                        </label>
                        <input className="keyboardInput form-control form-control-sm" type="text" name="nomAr" id="nomAr" dir="rtl" {...form.bind("nomAr", { type: "text" })} />
                      </div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="prenomAr">
                          Prenom en arabe
                        </label>
                        <input className="keyboardInput form-control form-control-sm" type="text" name="prenomAr" id="prenomAr" dir="rtl" {...form.bind("prenomAr", { type: "text" })} />
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="dateN">
                          Date de naissance
                        </label>
                        <input className="form-control form-control-sm" type="date" name="dateN" id="dateN" {...form.bind("dateN", { type: "date" })} />
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="sex">
                          Sexe
                        </label>
                        <select className="form-control form-control-sm" name="sex" id="sex" {...form.bind("sex", { select: true })}>
                          <option value="m">
                            Masculine
                          </option>
                          <option value="f">
                            Feminine
                          </option>
                        </select>
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="lieuN">
                          Lieu de naissance
                        </label>
                        <input className="form-control form-control-sm" type="text" name="lieuN" id="lieuN" {...form.bind("lieuN", { type: "text" })} />
                      </div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="lieuNAr">
                          Lieu de naissance en arabe
                        </label>
                        <input className="form-control form-control-sm keyboardInput" type="text" name="lieuNAr" id="lieuNAr" dir="rtl" {...form.bind("lieuNAr", { type: "text" })} />
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="adresse">
                          Adresse
                        </label>
                        <textarea className="form-control form-control-sm" name="adresse" id="adresse" cols="10" rows="5" {...form.bind("adresse")} placeholder="Adresse"></textarea>
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="ville">
                          Ville
                        </label>
                        <input className="form-control form-control-sm" type="text" name="ville" id="ville" {...form.bind("ville", { type: "text" })} />
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="telCandidat">
                          Numero de telephone
                        </label>
                        <input className="form-control form-control-sm" type="tel" name="telCandidat" id="telCandidat" {...form.bind("telCandidat", { type: "tel" })} />
                      </div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="nationalite">
                          Nationalite
                        </label>
                        <select className="form-control form-control-sm" name="nationalite" id="nationalite" {...form.bind("nationalite", { select: true })}>
                          {(_countries)?.map((country, i) => (
                            <option key={i} value={`${ng(country.country)}`}>
                              {" "}{country.country}{" "}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="sitFam">
                          Situation familiale
                        </label>
                        <select className="form-control form-control-sm" name="sitFam" id="sitFam" {...form.bind("sitFam", { select: true })}>
                          <option value="celebataire">
                            Célibataire
                          </option>
                          <option value="mariee">
                            Mariee
                          </option>
                        </select>
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="handCap">
                          Êtes-vous handicapé ?
                        </label>
                        <select className="form-control form-control-sm keyboardInput" name="handCap" id="handCap" {...form.bind("handCap", { select: true })}>
                          <option value="oui">
                            Oui
                          </option>
                          <option value="non">
                            Non
                          </option>
                        </select>
                      </div>
                      <div className="col-lg-3">
                        <label className="col-form-label-sm h6 control-label" htmlFor="thandCap">
                          Type de handicap (si oui)
                        </label>
                        <select className="form-control form-control-sm keyboardInput" name="thandCap" id="thandCap" {...form.bind("thandCap", { select: true })}>
                          <option value="handicape_physique">
                            Handicap Physique
                          </option>
                          <option value="handicape_auditif">
                            Handicap Auditif
                          </option>
                          <option value="handicape_visuel">
                            Handicap Visuel
                          </option>
                          <option value="autre">
                            Autre
                          </option>
                          <option value="aucune">
                            Aucune
                          </option>
                        </select>
                      </div>
                    </div>
                    {(!isRegistering) && (
                      <input className="btn btn-primary" type="submit" value="S'inscrire" disabled={!form.valid} />
                    )}
                    {(isRegistering) && (
                      <h5 className="text-primary">
                        {" Veuillez patienter, enregistrement du compte en cours "}
                      </h5>
                    )}
                  </form>
                  {(showRegError) && (
                    <h4 className="text-danger">
                      {" Erreur lors de l'enregistrement. Vérifiez si vous n'avez pas encore créé de compte. "}
                    </h4>
                  )}
                </div>
              )}
              {(isVerifyingToken) && (
                <div className="col-7 text-center m-auto p-3">
                  <h5 className="text-primary">
                    {" Veuillez patienter, vérification de vos informations de préinscription... "}
                  </h5>
                </div>
              )}
              {(showTokenInvalid) && (
                <div className="col-7 text-center m-auto">
                  <h4 className="text-light bg-danger p-3">
                    {" Le jeton que nous avons reçu est invalide ou a expiré "}
                  </h4>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </app-candidat-register>
  );
}
