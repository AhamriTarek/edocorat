// Port de src/app/core/candidat/components/doctorat-medecine/doctorat-medecine.component.{ts,html,css} (Angular, DoctoratMedecineComponent)
// Sélecteur Angular : [app-doctorat-medecine] — élément hôte reproduit ci-dessous.
import DiplomeType from '../../../../enums/DiplomeType';
import { deleteDiplome as deleteDiplomeRequest } from '../../../../services/candidat/candidatParcoursService';
import useDiplomeForm from '../useDiplomeForm';
import { useTranslate } from '../../../../i18n';
import { ng } from '../../../../utils/ng';

export default function DoctoratMedecine({ as: Host = 'div', className, ...hostAttrs }) {
  const { t } = useTranslate();
  const {
    form: candidatMedForm, countries, mentions, isFetchingInfo, errorText, isUpdating,
    diplomeFileLink, releveFileLink, diplome, onSubmit, onFileSelected,
  } = useDiplomeForm(DiplomeType.DOCTORATE_EN_MEDICINE);
  // le template appelle deleteDiplome(diplome) (méthode absente du composant Angular) : appel du service du même nom
  const deleteDiplome = d => deleteDiplomeRequest(d.id);

  return (
    <Host app-doctorat-medecine="" className={className} {...hostAttrs}>
      {(isFetchingInfo) && (
        <div>
          <h4>
            <img src="/assets/images/connexion/loading.webp" width="300" height="100" />
          </h4>
        </div>
      )}
      {(!isFetchingInfo) && (
        <div className="row">
          {(errorText) && (
            <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3">
              {" "}{errorText}{" "}
            </h5>
          )}
          <div className="form-card my-3">
            <h3 className="text-primary mt-3 border border-primary text-center p-3">
              {" "}{t('candidat.parcours.DOCTORATE_EN_MEDICINE')}{" "}
            </h3>
            <p className="text-primary mt-3 border border-primary text-center p-3">
              <i className="bi bi-exclamation-triangle fs-3 text-danger font-weight-bold"></i>
              {" "}{t('candidat.parcours.description-medecine')}{" "}
            </p>
            <form onSubmit={($event) => { $event.preventDefault(); onSubmit() }} noValidate>
              <div className="row">
                <div className="col-sm-9 col-lg-4">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="intitule">
                      {t('candidat.parcours.intitulé')}{" "}
                    </label>
                    <input className="form-control form-control-sm dateBac" type="text" required id="intitule" {...candidatMedForm.bind("intitule", { type: "text", required: true })} readOnly />
                  </div>
                </div>
                <div className="col-sm-9 col-lg-4">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="id_date_diplome_bac">
                      {t('candidat.parcours.type')}{" "}
                    </label>
                    <input className="form-control form-control-sm" type="text" {...candidatMedForm.bind("type", { type: "text" })} readOnly />
                  </div>
                </div>
                <div className="col-sm-3 col-lg-4 mb-3">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="id_bac">
                      {t('candidat.parcours.spécialité')}{" "}
                    </label>
                    <input className="form-control form-control-sm" type="text" {...candidatMedForm.bind("specialite", { type: "text" })} />
                  </div>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-lg-3">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="id_date_diplome_bac">
                      {t('candidat.parcours.date')}{" "}{t('candidat.parcours.DOCTORATE_EN_MEDICINE')}{" "}
                    </label>
                    <input className="form-control form-control-sm dateBac" type="date" required id="id_date_diplome_bac" {...candidatMedForm.bind("dateCommission", { type: "date", required: true })} />
                  </div>
                </div>
                <div className="col-3">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="id_Province_bac">
                      {t('candidat.parcours.pays')}{" "}
                    </label>
                    <select className="form-control form-control-sm" {...candidatMedForm.bind("pays", { select: true, required: true })} required id="id_Province_bac">
                      {(countries)?.map((country, i) => (
                        <option key={i} value={`${ng(country.country)}`}>
                          {" "}{country.country}{" "}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-3">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="id_ville_bac">
                      {t('candidat.parcours.ville')}{" "}
                    </label>
                    <input className="form-control form-control-sm" type="text" {...candidatMedForm.bind("ville", { type: "text" })} />
                  </div>
                </div>
                <div className="col-3">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label">
                      {t('candidat.parcours.province')}{" "}
                    </label>
                    <input className="form-control form-control-sm" type="text" name="province" maxLength="50" required id="id_ville_bac" {...candidatMedForm.bind("province", { type: "text", required: true, maxLength: 50 })} />
                  </div>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-md-4 col-lg-4 col-sm-6">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="id_mentionbac">
                      {t('candidat.parcours.mention')}{" "}
                    </label>
                    <select className="form-control form-control-sm" {...candidatMedForm.bind("mention", { select: true })} id="id_mentionbac">
                      {(mentions)?.map((m, i) => (
                        <option key={i} value={m.value}>
                          {" "}{m.value}{" "}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-4 col-lg-4 col-sm-6">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="id_nom_bac">
                      {t('candidat.parcours.etablissement')}{" "}
                    </label>
                    <input className="form-control form-control-sm etablissementBac" type="text" {...candidatMedForm.bind("etablissement", { type: "text", required: true, maxLength: 50 })} maxLength="50" required id="id_nom_bac" />
                  </div>
                </div>
                <div className="col-md-4 col-lg-4 col-sm-12">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="id_moyenne_bac">
                      {t('candidat.parcours.moyenne')}{" semestres"}
                    </label>
                    <input className="form-control form-control-sm" type="number" step=".01" max="20.0" {...candidatMedForm.bind("moyen_generale", { type: "number", required: true, maxLength: 50, max: 20 })} maxLength="50" required id="id_moyenne_bac" />
                  </div>
                </div>
              </div>
              <div className="row mt-5">
                <div className="mb-3">
                  <label className="form-label" htmlFor="bac_dip">
                    {t('candidat.parcours.diplome')}{" "}{t('candidat.parcours.DOCTORATE_EN_MEDICINE')}{" pdf "}
                    <span className="text-danger h6">
                      {" < 4MO "}
                    </span>
                  </label>
                  {(diplomeFileLink) && (
                    <h6 className="text-primary">
                      {" "}{t('candidat.parcours.fichier_courant')}{" : "}{diplomeFileLink}{" "}
                    </h6>
                  )}
                  <input className="form-control diplomeBac" type="file" accept="application/pdf" {...candidatMedForm.bind("diplomeFile", { type: "file" })} onChange={($event) => { onFileSelected($event, 'dfile') }} />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="relBac">
                    {t('candidat.parcours.releves')}{" pdf "}
                    <span className="text-danger h6">
                      {" < 4MO "}
                    </span>
                  </label>
                  {(releveFileLink) && (
                    <h6 className="text-primary">
                      {" "}{t('candidat.parcours.fichier_courant')}{" : "}{releveFileLink}{" "}
                    </h6>
                  )}
                  <input className="form-control releveBac" type="file" id="relBac" accept="application/pdf" {...candidatMedForm.bind("relevefile", { type: "file" })} onChange={($event) => { onFileSelected($event, 'rfile') }} />
                </div>
              </div>
              <div className="col col-sm-12 col-lg-6 d-flex justify-content-around align-items-center">
                {(!isUpdating) && (
                  <button className="btn btn-primary btn-sm" type="submit" disabled={!candidatMedForm.valid}>
                    <i className="bi bi-check-circle"></i>
                    {" "}{t('candidat.info_perso.confirmer')}{" "}
                  </button>
                )}
                <button className="btn btn-danger btn-sm" type="submit" onClick={() => { deleteDiplome(diplome) }}>
                  <i className="bi bi-trash3"></i>
                  {" supprimer "}
                </button>
                {(isUpdating) && (
                  <span className="spinner-grow text-primary spinner-grow-lg" role="status" aria-hidden="true"></span>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </Host>
  );
}
