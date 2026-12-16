// Port de src/app/core/candidat/components/info-personnels/info-personnels.component.{ts,html,css} (Angular, InfoPersonnelsComponent)
// Sélecteur Angular : app-info-personnels — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import './InfoPersonnels.css';
import { useTranslate } from '../../../../i18n';
import { updateUserInfo } from '../../../../services/authService';
import { getCountries } from '../../../../services/candidat/countriesService';
import { getCandidatInfo, updateCandidatInfo as updateCandidatInfoRequest } from '../../../../services/candidat/candidatService';
import { FormControl, FormGroup, useFormGroup } from '../../../../shared/forms/ngForms';
import { ng } from '../../../../utils/ng';

export default function InfoPersonnels({ className, ...hostAttrs }) {
  const { t } = useTranslate();
  const [isUpdating, setIsUpdating] = useState(false);
  const [permitUpdate, setPermitUpdate] = useState(true);
  const [errorText, setErrorText] = useState(undefined);
  const [isFetchingInfo, setIsFetchingInfo] = useState(true);
  const [_countries, setCountries] = useState(undefined);
  const [selectedFile, setSelectedFile] = useState(undefined);
  const [photoLink, setPhotoLink] = useState(undefined);
  const candidatInfoForm = useFormGroup(() => new FormGroup({
    prenom: new FormControl(''),
    nom: new FormControl(''),
    nomCandidatAr: new FormControl(''),
    prenomCandidatAr: new FormControl(''),
    cin: new FormControl(''),
    cne: new FormControl(''),
    adresse: new FormControl(''),
    adresseAr: new FormControl(''),
    pays: new FormControl(''),
    sexe: new FormControl(''),
    villeDeNaissance: new FormControl(''),
    villeDeNaissanceAr: new FormControl(''),
    ville: new FormControl(''),
    dateDeNaissance: new FormControl(''),
    typeDeHandiCape: new FormControl(''),
    academie: new FormControl(''),
    mailCandidat: new FormControl(''),
    telCandidat: new FormControl(''),
    pathPhoto: new FormControl(''),
    situation_familiale: new FormControl(''),
    fonctionnaire: new FormControl(''),
  }));

  // ngOnInit
  useEffect(() => {
    getCountries().then(res => {
      setCountries(res.data);
    });
    getCandidatInfo()
      .then(res => {
        setIsFetchingInfo(false);
        const f = candidatInfoForm;
        f.get('prenom')?.setValue(res.prenom);
        f.get('prenomCandidatAr')?.setValue(res.prenomCandidatAr);
        f.get('nom')?.setValue(res.nom);
        f.get('nomCandidatAr')?.setValue(res.nomCandidatAr);
        f.get('cin')?.setValue(res.cin);
        f.get('cne')?.setValue(res.cne);
        f.get('adresse')?.setValue(res.adresse);
        f.get('adresseAr')?.setValue(res.adresseAr);
        f.get('pays')?.setValue(res.pays);
        f.get('ville')?.setValue(res.ville);
        f.get('villeDeNaissance')?.setValue(res.villeDeNaissance);
        f.get('villeDeNaissanceAr')?.setValue(res.villeDeNaissanceAr);
        f.get('dateDeNaissance')?.setValue(res.dateDeNaissance);
        f.get('typeHandicap')?.setValue(res.typeDeHandiCape); // contrôle inexistant : sans effet (comme l'Angular)
        f.get('academie')?.setValue(res.academie);
        f.get('mailCandidat')?.setValue(res.email);
        f.get('telCandidat')?.setValue(res.telCandidat);
        f.get('situation_familiale')?.setValue(res.situation_familiale);
        f.get('foctionnaire')?.setValue(res.fonctionnaire); // contrôle inexistant : sans effet
        f.get('sexe')?.setValue(res.sexe);
        if (res.pathPhoto) {
          setPhotoLink(res.pathPhoto.substring(res.pathPhoto.lastIndexOf('/') + 1));
        }
      })
      .catch(() => {
        setTimeout(() => window.location.reload(), 2000);
      });
  }, [candidatInfoForm]);

  const updateCandidatInfo = () => {
    setErrorText(undefined);
    setIsUpdating(true);
    const formdata = candidatInfoForm.toFormData();
    if (selectedFile) formdata.set('pathPhoto', selectedFile, selectedFile.name);
    updateCandidatInfoRequest(formdata)
      .then(d => {
        if (d) {
          updateUserInfo(d.nom, d.prenom, d.pathPhoto);
        }
      })
      .catch(() => {
        setErrorText("Une erreur s'est produite lors de la mise à jour. Revérifiez vos données ou réessayez plus tard.");
      })
      .finally(() => setIsUpdating(false));
  };

  const onFileSelected = event => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.size > 1000000) {
        setErrorText('La taille du fichier ne peut pas être supérieure à 1 Mo.');
        setPermitUpdate(false);
      } else {
        setErrorText(undefined);
        setPermitUpdate(true);
        setSelectedFile(file);
      }
    }
  };

  return (
    <app-info-personnels className={className} {...hostAttrs}>
      {(isFetchingInfo) && (
        <div _ngcontent-cand-info-personnels="">
          <h4 _ngcontent-cand-info-personnels="">
            <img src="/assets/images/connexion/loading.webp" width="300" height="100" _ngcontent-cand-info-personnels="" />
          </h4>
        </div>
      )}
      {(!isFetchingInfo) && (
        <div className="row" _ngcontent-cand-info-personnels="">
          {(errorText) && (
            <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3" _ngcontent-cand-info-personnels="">
              {" "}{errorText}{" "}
            </h5>
          )}
          <form onSubmit={($event) => { $event.preventDefault(); updateCandidatInfo() }} noValidate _ngcontent-cand-info-personnels="">
            <div className="row mb-3" _ngcontent-cand-info-personnels="">
              <div className="col-lg-10" _ngcontent-cand-info-personnels="">
                <div className="mb-3" _ngcontent-cand-info-personnels="">
                  <label className="form-label" htmlFor="formFile" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.importer_photo_profil')}
                  </label>
                  <span className="text-danger fw-bold" _ngcontent-cand-info-personnels="">
                    {"(Taille <= 1mb)"}
                  </span>
                  {(photoLink) && (
                    <p className="text-primary" _ngcontent-cand-info-personnels="">
                      <i className="bi bi-image" _ngcontent-cand-info-personnels=""></i>
                      <span className="fw-bold text-decoration-underline m-1" _ngcontent-cand-info-personnels="">
                        {t('candidat.info_perso.photo_courant')}
                      </span>
                      {" "}{photoLink}
                    </p>
                  )}
                  <input className="form-control" onChange={($event) => { onFileSelected($event) }} type="file" accept="image/png, image/jpeg, image/bmp" {...candidatInfoForm.bind("pathPhoto", { type: "file" })} _ngcontent-cand-info-personnels="" />
                </div>
              </div>
            </div>
            <div className="row mb-3" _ngcontent-cand-info-personnels="">
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_nom" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.Nom')}
                  </label>
                  <input className="form-control form-control-sm" type="text" name="nom" maxLength="50" required {...candidatInfoForm.bind("nom", { type: "text", required: true, maxLength: 50 })} id="id_nom" _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_prenom" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.Prenom')}
                  </label>
                  <input className="form-control form-control-sm" type="text" name="prenom" maxLength="50" required id="id_prenom" {...candidatInfoForm.bind("prenom", { type: "text", required: true, maxLength: 50 })} _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_cin" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.CIN')}
                  </label>
                  <input className="form-control form-control-sm" type="text" name="cin" maxLength="12" min="2" required id="id_cin" {...candidatInfoForm.bind("cin", { type: "text", required: true, maxLength: 12 })} _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_cne" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.CNE')}
                  </label>
                  <input className="form-control form-control-sm" type="text" name="cne" maxLength="12" min="2" required {...candidatInfoForm.bind("cne", { type: "text", required: true, maxLength: 12 })} id="id_cne" _ngcontent-cand-info-personnels="" />
                </div>
              </div>
            </div>
            <div className="row mb-3" _ngcontent-cand-info-personnels="">
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6" htmlFor="id_nom_ar" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.Nom_ar')}
                  </label>
                  <input className="form-control form-control-sm keyboardInput" type="text" name="nom_ar" dir="rtl" maxLength="50" id="id_nom_ar" {...candidatInfoForm.bind("nomCandidatAr", { type: "text", maxLength: 50 })} _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6" htmlFor="id_prenom_ar" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.Prenom_ar')}
                  </label>
                  <input className="form-control form-control-sm keyboardInput" type="text" name="prenom_ar" dir="rtl" maxLength="50" id="id_prenom_ar" {...candidatInfoForm.bind("prenomCandidatAr", { type: "text", maxLength: 50 })} _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_date_naissance" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.date_naissance')}
                  </label>
                  <input className="form-control form-control-sm" type="date" name="date_naissance" required id="id_date_naissance" {...candidatInfoForm.bind("dateDeNaissance", { type: "date", required: true })} _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_sexe" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.sexe')}
                  </label>
                  <div className="form-group" _ngcontent-cand-info-personnels="">
                    <select className="form-select form-select-sm" {...candidatInfoForm.bind("sexe", { select: true, required: true })} name="sexe" required id="id_sexe" _ngcontent-cand-info-personnels="">
                      <option value="m" /* selected */ _ngcontent-cand-info-personnels="">
                        {t('candidat.info_perso.masculine')}
                      </option>
                      <option value="f" _ngcontent-cand-info-personnels="">
                        {t('candidat.info_perso.feminine')}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="row mb-3" _ngcontent-cand-info-personnels="">
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_lieu_naissance" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.lieu_naissance')}
                  </label>
                  <input className="form-control form-control-sm" type="text" name="lieu_naissance" {...candidatInfoForm.bind("villeDeNaissance", { type: "text", required: true, maxLength: 200 })} maxLength="200" required id="id_lieu_naissance" _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6" htmlFor="id_lieu_naissance_ar" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.lieu_naissance_ar')}
                  </label>
                  <input className="form-control form-control-sm keyboardInput" type="text" name="lieu_naissance_ar" {...candidatInfoForm.bind("villeDeNaissanceAr", { type: "text", maxLength: 200 })} dir="rtl" maxLength="200" id="id_lieu_naissance_ar" _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_adresse_personnelle" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.adresse_residence')}
                  </label>
                  <input className="form-control form-control-sm" type="text" name="" maxLength="300" required id="id_adresse_personnelle" {...candidatInfoForm.bind("adresse", { type: "text", required: true, maxLength: 300 })} _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_ville" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.ville_naissance')}
                  </label>
                  <input className="form-control form-control-sm" type="text" name="ville" maxLength="45" required id="id_ville" {...candidatInfoForm.bind("ville", { type: "text", required: true, maxLength: 45 })} _ngcontent-cand-info-personnels="" />
                </div>
              </div>
            </div>
            <div className="row mb-3" _ngcontent-cand-info-personnels="">
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_lieu_naissance" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.ville_naissance_ar')}
                  </label>
                  <input className="form-control form-control-sm keyboardInput" type="text" name="ville_naissance" {...candidatInfoForm.bind("villeDeNaissanceAr", { type: "text", maxLength: 17 })} maxLength="17" dir="rtl" id="id_lieu_naissance" _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_telephone" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.telephone')}
                  </label>
                  <input className="form-control form-control-sm" type="tel" name="telephone" {...candidatInfoForm.bind("telCandidat", { type: "tel", required: true, maxLength: 20 })} maxLength="20" required id="id_telephone" _ngcontent-cand-info-personnels="" />
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" htmlFor="id_Province_bac" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.Pays')}
                  </label>
                  <select className="form-control form-control-sm" {...candidatInfoForm.bind("pays", { select: true, required: true })} required id="id_Province_bac" _ngcontent-cand-info-personnels="">
                    {(_countries)?.map((country, i) => (
                      <option key={i} value={`${ng(country.country)}`} _ngcontent-cand-info-personnels="">
                        {" "}{country.country}{" "}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-lg-3" _ngcontent-cand-info-personnels="">
                <div className="form-group required" _ngcontent-cand-info-personnels="">
                  <label className="col-form-label-sm h6 control-label" _ngcontent-cand-info-personnels="">
                    {t('candidat.info_perso.fonctionnaire')}
                  </label>
                  <select className="form-select form-select-sm" {...candidatInfoForm.bind("fonctionnaire", { select: true })} name="" _ngcontent-cand-info-personnels="">
                    <option value="oui" _ngcontent-cand-info-personnels="">
                      oui
                    </option>
                    <option value="non" _ngcontent-cand-info-personnels="">
                      non
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div className="col-3 my-3" _ngcontent-cand-info-personnels="">
              {(!isUpdating) && (
                <button className="btn btn-primary m-auto" type="submit" disabled={!permitUpdate} _ngcontent-cand-info-personnels="">
                  {" "}{t('candidat.info_perso.confirmer')}{" "}
                </button>
              )}
              {(isUpdating) && (
                <h4 _ngcontent-cand-info-personnels="">
                  <img src="/assets/images/connexion/loading.webp" width="300" height="100" _ngcontent-cand-info-personnels="" />
                </h4>
              )}
            </div>
          </form>
        </div>
      )}
    </app-info-personnels>
  );
}
