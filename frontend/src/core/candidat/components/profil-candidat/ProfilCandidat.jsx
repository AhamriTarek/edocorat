// Port de src/app/core/candidat/components/profil-candidat/profil-candidat.component.{ts,html,css} (Angular, ProfilCandidatComponent)
// Sélecteur Angular : app-profil-candidat — élément hôte reproduit ci-dessous.
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './ProfilCandidat.css';
import { onMediaLinkClick } from '../../../../services/mediaDownload';
import { API_URL } from '../../../../config/env';
import { getCandidatProfile } from '../../../../services/candidat/candidatService';
import { ng } from '../../../../utils/ng';

export default function ProfilCandidat({ className, ...hostAttrs }) {
  const { id } = useParams();
  const [candidat, setCandidat] = useState(undefined);
  const [isFetchingInfo, setIsFetchingInfo] = useState(true);
  const [errorText] = useState('');

  // ngOnInit : id lu dans les paramètres de la route (undefined sur /profil, comme l'Angular)
  useEffect(() => {
    getCandidatProfile(id).then(res => {
      setIsFetchingInfo(false);
      (res['diplomes'] ?? []).forEach(d => {
        d.annexes.forEach(a => {
          a.pathFile = `${API_URL}` + a.pathFile;
        });
      });
      setCandidat(res);
    });
  }, [id]);

  return (
    <app-profil-candidat className={className} {...hostAttrs}>
      {(isFetchingInfo) && (
        <div _ngcontent-cand-profil-candidat="">
          <h4 _ngcontent-cand-profil-candidat="">
            <img src="/assets/images/connexion/loading.webp" width="300" height="100" _ngcontent-cand-profil-candidat="" />
          </h4>
        </div>
      )}
      {(!isFetchingInfo) && (
        <div className="row" _ngcontent-cand-profil-candidat="">
          {(errorText) && (
            <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3" _ngcontent-cand-profil-candidat=""></h5>
          )}
          <section className="bg-white container-fluid" _ngcontent-cand-profil-candidat="">
            <div className="container py-5" _ngcontent-cand-profil-candidat="">
              <div className="row" _ngcontent-cand-profil-candidat="">
                <div className="col-lg-4" _ngcontent-cand-profil-candidat="">
                  <div className="card mb-4" _ngcontent-cand-profil-candidat="">
                    <div className="bg-light" _ngcontent-cand-profil-candidat=""></div>
                    <div className="card-body text-center img" _ngcontent-cand-profil-candidat="">
                      <img className="img-fluid" src={candidat?.pathPhoto
                      ? str + candidat?.pathPhoto
                      : '/assets/images/unknown_pic.jpg'} alt="avatar" _ngcontent-cand-profil-candidat="" />
                      <h5 className="my-3" _ngcontent-cand-profil-candidat="">
                        {candidat.prenom}{" "}{candidat.nom}
                      </h5>
                      <p className="mb-3" _ngcontent-cand-profil-candidat="">
                        {candidat.email}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-8" _ngcontent-cand-profil-candidat="">
                  <div className="card mb-4" _ngcontent-cand-profil-candidat="">
                    <div className="card-body" _ngcontent-cand-profil-candidat="">
                      <h3 className="mb-2" _ngcontent-cand-profil-candidat="">
                        Information personelles
                      </h3>
                      <div className="row" _ngcontent-cand-profil-candidat="">
                        <div className="col-lg-6" _ngcontent-cand-profil-candidat="">
                          <div className="row" _ngcontent-cand-profil-candidat="">
                            <div className="col-sm-3" _ngcontent-cand-profil-candidat="">
                              <p className="mb-0" _ngcontent-cand-profil-candidat="">
                                Nom
                              </p>
                            </div>
                            <div className="col-sm-9" _ngcontent-cand-profil-candidat="">
                              <p className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                                {candidat.nom}
                              </p>
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                          <div className="row" _ngcontent-cand-profil-candidat="">
                            <div className="col-sm-3" _ngcontent-cand-profil-candidat="">
                              <p className="mb-0" _ngcontent-cand-profil-candidat="">
                                prenom
                              </p>
                            </div>
                            <div className="col-sm-9" _ngcontent-cand-profil-candidat="">
                              <p className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                                {candidat.prenom}
                              </p>
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                          <div className="row" _ngcontent-cand-profil-candidat="">
                            <div className="col-sm-3" _ngcontent-cand-profil-candidat="">
                              <p className="mb-0" _ngcontent-cand-profil-candidat="">
                                cin
                              </p>
                            </div>
                            <div className="col-sm-9" _ngcontent-cand-profil-candidat="">
                              <p className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                                {candidat.cin}
                              </p>
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                          <div className="row" _ngcontent-cand-profil-candidat="">
                            <div className="col-sm-3" _ngcontent-cand-profil-candidat="">
                              <p className="mb-0" _ngcontent-cand-profil-candidat="">
                                cne
                              </p>
                            </div>
                            <div className="col-sm-9" _ngcontent-cand-profil-candidat="">
                              <p className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                                {candidat.cne}
                              </p>
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                          <div className="row" _ngcontent-cand-profil-candidat="">
                            <div className="col-sm-3" _ngcontent-cand-profil-candidat="">
                              <p className="mb-0" _ngcontent-cand-profil-candidat="">
                                ville
                              </p>
                            </div>
                            <div className="col-sm-9" _ngcontent-cand-profil-candidat="">
                              <p className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                                {candidat.ville}
                              </p>
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                        </div>
                        <div className="col-lg-6" _ngcontent-cand-profil-candidat="">
                          <div className="row" _ngcontent-cand-profil-candidat="">
                            <div className="col-sm-4" _ngcontent-cand-profil-candidat="">
                              <p className="mb-0" _ngcontent-cand-profil-candidat="">
                                sexe
                              </p>
                            </div>
                            <div className="col-sm-8" _ngcontent-cand-profil-candidat="">
                              <p className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                                {candidat.sexe}
                              </p>
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                          <div className="row" _ngcontent-cand-profil-candidat="">
                            <div className="col-sm-4" _ngcontent-cand-profil-candidat="">
                              <p className="mb-0" _ngcontent-cand-profil-candidat="">
                                Pays
                              </p>
                            </div>
                            <div className="col-sm-8" _ngcontent-cand-profil-candidat="">
                              <p className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                                {candidat.pays}
                              </p>
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                          <div className="row" _ngcontent-cand-profil-candidat="">
                            <div className="col-sm-4" _ngcontent-cand-profil-candidat="">
                              <p className="mb-0" _ngcontent-cand-profil-candidat="">
                                Telephone
                              </p>
                            </div>
                            <div className="col-sm-8" _ngcontent-cand-profil-candidat="">
                              <p className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                                {candidat.telCandidat}
                              </p>
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                          <div className="row" _ngcontent-cand-profil-candidat="">
                            <div className="col-sm-4" _ngcontent-cand-profil-candidat="">
                              <p className="mb-0" _ngcontent-cand-profil-candidat="">
                                Address
                              </p>
                            </div>
                            <div className="col-sm-8" _ngcontent-cand-profil-candidat="">
                              <p className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                                {candidat.adresse}
                              </p>
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                          {/* <div class="row"> <div class="col-sm-5"> <p class="mb-0">fonctionnaire</p> </div> <div class="col-sm-5"> <p class="text-muted mb-0">{{candidat.fonctionnaire}}</p> </div> </div> */}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card mb-4" _ngcontent-cand-profil-candidat="">
                    <div className="card-body" _ngcontent-cand-profil-candidat="">
                      <h3 className="mb-2" _ngcontent-cand-profil-candidat="">
                        Diplome
                      </h3>
                      <hr _ngcontent-cand-profil-candidat="" />
                      {(candidat['diplomes'])?.map((d, i) => (
                        <div key={i} className="row" _ngcontent-cand-profil-candidat="">
                          <div className="col-sm-3" _ngcontent-cand-profil-candidat="">
                            <p className="mb-0" _ngcontent-cand-profil-candidat="">
                              {d.intitule}
                            </p>
                            {(d.annexes)?.map((a, i) => (
                              <a key={i} className="btn btn-outline-info mt-2 me-2" type="button" href={`${ng(a.pathFile)}`} onClick={onMediaLinkClick(a.pathFile.replace(API_URL, ''))} _ngcontent-cand-profil-candidat="">
                                {"Telecharger "}{a.typeAnnexe}
                              </a>
                            ))}
                          </div>
                          <div className="col-sm-9" _ngcontent-cand-profil-candidat="">
                            <div className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                              {" etablissement: \""}{d.etablissement}{"\" "}
                            </div>
                            <hr _ngcontent-cand-profil-candidat="" />
                            <div className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                              {" specialite: \""}{d.specialite}{"\" "}
                            </div>
                            <hr _ngcontent-cand-profil-candidat="" />
                            <div className="text-muted mb-0" _ngcontent-cand-profil-candidat="">
                              {" moyen generale: "}{d.moyen_generale}{" "}
                            </div>
                            <hr _ngcontent-cand-profil-candidat="" />
                            <div className="text-muted mb-4" _ngcontent-cand-profil-candidat="">
                              {"mention: \""}{d.mention}{"\""}
                            </div>
                          </div>
                          <hr _ngcontent-cand-profil-candidat="" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </app-profil-candidat>
  );
}
