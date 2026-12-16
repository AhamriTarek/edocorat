// Port de src/app/core/candidat/components/demande-inscription/demande-inscription.component.{ts,html,css} (Angular, DemandeInscriptionComponent)
// Sélecteur Angular : app-demande-inscription — élément hôte reproduit ci-dessous.
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import './DemandeInscription.css';
import NgLink from '../../../../shared/router/NgLink';

export default function DemandeInscription({ className, ...hostAttrs }) {
  // public name = 'demande d\'inscription' (non utilisé par le template)
  const openPDF = () => {
    const DATA = document.getElementById('htmlData');
    html2canvas(DATA).then(canvas => {
      const fileWidth = 208;
      const fileHeight = (canvas.height * fileWidth) / canvas.width;
      const FILEURI = canvas.toDataURL('image/png');
      const PDF = new jsPDF('p', 'mm', 'a4');
      const position = 0;
      PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
      PDF.save('demande inscription.pdf');
    });
  };

  return (
    <app-demande-inscription className={className} {...hostAttrs}>
      <div className="my-3" _ngcontent-cand-demande-inscription="">
        <NgLink as="button" routerLink={"/candidat/notifications"} className="btn btn-primary" type="button" _ngcontent-cand-demande-inscription="">
          {"< retour"}
        </NgLink>
      </div>
      <div className="col-md-4 text-right" _ngcontent-cand-demande-inscription="">
        <button className="btn btn-success btn-block" onClick={() => { openPDF() }} _ngcontent-cand-demande-inscription="">
          Download PDF
        </button>
      </div>
      <div id="htmlData" _ngcontent-cand-demande-inscription="">
        <div className="second_div" _ngcontent-cand-demande-inscription="">
          <div className="inside_second" _ngcontent-cand-demande-inscription="">
            <h3 _ngcontent-cand-demande-inscription="">
              DEMANDE D’INSCRIPTION EN 1ERE ANNEE DE DOCTORAT Année Universitaire : $:year1/$:year2
            </h3>
            <h4 _ngcontent-cand-demande-inscription="">
              Centre d’Etudes Doctorales en $:inscription_info.ced
            </h4>
          </div>
        </div>
        <main _ngcontent-cand-demande-inscription="">
          <div className="main_div" _ngcontent-cand-demande-inscription="">
            <div className="gray_div" _ngcontent-cand-demande-inscription="">
              <h4 _ngcontent-cand-demande-inscription="">
                Identité
              </h4>
            </div>
            <div _ngcontent-cand-demande-inscription="">
              <h5 _ngcontent-cand-demande-inscription="">
                {"Nom: "}
                <span _ngcontent-cand-demande-inscription="">
                  $:inscription_info.candidat.nomCandidat
                </span>
              </h5>
              <h5 _ngcontent-cand-demande-inscription="">
                {"Prenom: "}
                <span _ngcontent-cand-demande-inscription="">
                  $:inscription_info.candidat.prenomCandidat
                </span>
              </h5>
              <div className="two_columns" _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Date de naissance: "}
                  <span _ngcontent-cand-demande-inscription="">
                    {" $:inscription_info.candidat.dateDeNaissance"}
                  </span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Lieu de naissance: "}
                  <span _ngcontent-cand-demande-inscription="">
                    {" $:inscription_info.candidat.villeDeNaissance"}
                  </span>
                </h5>
              </div>
              <div className="two_columns" _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Province: "}
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.candidat.ville
                  </span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Nationalite : "}
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.candidat.nom_pays
                  </span>
                </h5>
              </div>
              <div className="two_columns" _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Numéro de la CIN : "}
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.candidat.cin
                  </span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Code National de l’Etudiant (CNE) : "}
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.candidat.cne
                  </span>
                </h5>
              </div>
              <h5 _ngcontent-cand-demande-inscription="">
                Adresse :
                <span _ngcontent-cand-demande-inscription="">
                  $:inscription_info.candidat.adresse
                </span>
              </h5>
            </div>
          </div>
          <div className="main_div" _ngcontent-cand-demande-inscription="">
            <div className="gray_div" _ngcontent-cand-demande-inscription="">
              <h4 _ngcontent-cand-demande-inscription="">
                {" Diplôme obtenu : $:inscription_info.titre_diplome "}
              </h4>
            </div>
            <div _ngcontent-cand-demande-inscription="">
              <div className="two_columns" _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Dernier diplôme obtenu : "}
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.titre_diplome
                  </span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Spécialité : "}
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.specialite
                  </span>
                </h5>
              </div>
              <div className="two_columns" _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Année d'obtention : "}
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.annee_obtention
                  </span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  Mention :
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.mention
                  </span>
                </h5>
              </div>
            </div>
          </div>
          <div className="main_div" id="dash" _ngcontent-cand-demande-inscription="">
            <div className="gray_div" _ngcontent-cand-demande-inscription="">
              <h4 _ngcontent-cand-demande-inscription="">
                {"Thèse preparée : "}
              </h4>
            </div>
            <div _ngcontent-cand-demande-inscription="">
              <h5 _ngcontent-cand-demande-inscription="">
                Structure de recherche d’accueil:
              </h5>
              <h5 className="toright" _ngcontent-cand-demande-inscription="">
                Laboratoire/ Equipe :
                <span _ngcontent-cand-demande-inscription="">
                  $:inscription_info.lab
                </span>
              </h5>
              <h5 _ngcontent-cand-demande-inscription="">
                Etablissement:
                <span _ngcontent-cand-demande-inscription="">
                  $:inscription_info.etablissement
                </span>
              </h5>
              <h5 _ngcontent-cand-demande-inscription="">
                Formation doctorale :
                <span _ngcontent-cand-demande-inscription="">
                  $:inscription_info.formation_doctorale
                </span>
              </h5>
              <h5 _ngcontent-cand-demande-inscription="">
                Directeur principal de la thèse :
              </h5>
              <h5 className="toright" _ngcontent-cand-demande-inscription="">
                Nom et prénom :
                <span _ngcontent-cand-demande-inscription="">
                  $:inscription_info.directeur
                </span>
              </h5>
              <div className="two_columns" _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  {"Tél : "}
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.tel_directeur
                  </span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  E-mail : :
                  <span _ngcontent-cand-demande-inscription="">
                    $:inscription_info.email_directeur
                  </span>
                </h5>
              </div>
            </div>
            <h5 _ngcontent-cand-demande-inscription="">
              Co-directeur de thèse:
            </h5>
            <h5 className="toright" _ngcontent-cand-demande-inscription="">
              Nom et prénom :
              <span _ngcontent-cand-demande-inscription="">
                $:inscription_info.codirecteur
              </span>
            </h5>
            <div className="two_columns" _ngcontent-cand-demande-inscription="">
              <h5 _ngcontent-cand-demande-inscription="">
                {"Tél : "}
                <span _ngcontent-cand-demande-inscription="">
                  $:inscription_info.tel_codirecteur
                </span>
              </h5>
              <h5 _ngcontent-cand-demande-inscription="">
                E-mail : :
                <span _ngcontent-cand-demande-inscription="">
                  $:inscription_info.email_codirecteur
                </span>
              </h5>
            </div>
            <h5 _ngcontent-cand-demande-inscription="">
              Intitulé de la thèse :
            </h5>
            <h5 _ngcontent-cand-demande-inscription="">
              $:inscription_info.intitule_these
            </h5>
          </div>
        </main>
        <div id="date_text" _ngcontent-cand-demande-inscription="">
          <h5 _ngcontent-cand-demande-inscription="">
            Fès le
            <span _ngcontent-cand-demande-inscription="">
              $:inscription_info.date_today
            </span>
          </h5>
        </div>
        <section id="date_text_1" _ngcontent-cand-demande-inscription="">
          <div className="div_equal" _ngcontent-cand-demande-inscription="">
            <h5 _ngcontent-cand-demande-inscription="">
              Directeur principal de la thèse
            </h5>
          </div>
          <div className="div_equal_1" _ngcontent-cand-demande-inscription="">
            <div _ngcontent-cand-demande-inscription="">
              <h5 _ngcontent-cand-demande-inscription="">
                Signatures
              </h5>
              <h5 _ngcontent-cand-demande-inscription="">
                {"Responsable de la structure d’accueil "}
              </h5>
            </div>
            <br _ngcontent-cand-demande-inscription="" />
            <br _ngcontent-cand-demande-inscription="" />
            <br _ngcontent-cand-demande-inscription="" />
            <br _ngcontent-cand-demande-inscription="" />
            <br _ngcontent-cand-demande-inscription="" />
            <br _ngcontent-cand-demande-inscription="" />
            <br _ngcontent-cand-demande-inscription="" />
            <br _ngcontent-cand-demande-inscription="" />
            <div className="div_equal_1" _ngcontent-cand-demande-inscription="">
              <h5 _ngcontent-cand-demande-inscription="">
                {"Chef de l’Etablissement de domiciliation de la formation doctorale "}
              </h5>
            </div>
          </div>
          <div className="div_equal" _ngcontent-cand-demande-inscription="">
            <h5 _ngcontent-cand-demande-inscription="">
              {"Directeur du Centre d'études doctorales"}
            </h5>
          </div>
        </section>
        <div style={{ pageBreakBefore: "always" }} _ngcontent-cand-demande-inscription=""></div>
        <div className="ar" dir="rtl" _ngcontent-cand-demande-inscription="">
          {/* <header> <img src="/static/assets/images/identite.png" width="500" height="83" alt=""> <div tal:switch="inscription_info.candidat.pathPhoto is None"> <img tal:case="False" src="" width="100" height="100" alt="path photo pour son photo de profil"> <img tal:case="True" src="/static/candidat/imgs/user.png" width="100" height="100" alt="path photo pour son photo de profil"> </div> </header> */}
          <div className="second_div" _ngcontent-cand-demande-inscription="">
            <div className="inside_second" _ngcontent-cand-demande-inscription="">
              <h3 _ngcontent-cand-demande-inscription="">
                {"بطاقة التسجيل بالدكتوراه "}
              </h3>
              <h4 _ngcontent-cand-demande-inscription="">
                {" مركز دراسات الدكتوراه: "}
              </h4>
            </div>
          </div>
          <main _ngcontent-cand-demande-inscription="">
            <div className="main_div" _ngcontent-cand-demande-inscription="">
              <div className="gray_div" _ngcontent-cand-demande-inscription="">
                هوية الطالب الباحث :
              </div>
              <div _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  {"الاسم العائلي:: "}
                  <span _ngcontent-cand-demande-inscription=""></span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  {"الاسم الشخصي:: "}
                  <span _ngcontent-cand-demande-inscription=""></span>
                </h5>
                <div className="two_columns" _ngcontent-cand-demande-inscription="">
                  <h5 _ngcontent-cand-demande-inscription="">
                    {"تاريخ الازدياد: : "}
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                  <h5 _ngcontent-cand-demande-inscription="">
                    {"مكان الازدياد: : "}
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                </div>
                <div className="two_columns" _ngcontent-cand-demande-inscription="">
                  <h5 _ngcontent-cand-demande-inscription="">
                    {"البلد: "}
                    <span _ngcontent-cand-demande-inscription="">
                      $:inscription_info.candidat.ville
                    </span>
                  </h5>
                  <h5 _ngcontent-cand-demande-inscription="">
                    {"الجنسية: "}
                    <span _ngcontent-cand-demande-inscription="">
                      $:inscription_info.candidat.nom_pays
                    </span>
                  </h5>
                </div>
                <div className="two_columns" _ngcontent-cand-demande-inscription="">
                  <h5 _ngcontent-cand-demande-inscription="">
                    {"ر.و.ط: "}
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                  <h5 _ngcontent-cand-demande-inscription="">
                    {"ر.ب.ت.و: "}
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                </div>
                <h5 _ngcontent-cand-demande-inscription="">
                  العنوان: :
                  <span _ngcontent-cand-demande-inscription=""></span>
                </h5>
              </div>
            </div>
            <div className="main_div" _ngcontent-cand-demande-inscription="">
              <div className="gray_div" _ngcontent-cand-demande-inscription="">
                الشھادة المحصل علیھا:
              </div>
              <div _ngcontent-cand-demande-inscription="">
                <div className="two_columns" _ngcontent-cand-demande-inscription="">
                  <h5 _ngcontent-cand-demande-inscription="">
                    {"آخر شھادة : "}
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                  <h5 _ngcontent-cand-demande-inscription="">
                    تخصص:
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                </div>
                <div className="two_columns" _ngcontent-cand-demande-inscription="">
                  <h5 _ngcontent-cand-demande-inscription="">
                    {"سنة الحصول على الشھادة: "}
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                  <h5 _ngcontent-cand-demande-inscription="">
                    المیزة:
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                </div>
              </div>
            </div>
            <div className="main_div" id="dash" _ngcontent-cand-demande-inscription="">
              <div className="gray_div" _ngcontent-cand-demande-inscription="">
                معلومات تھم الأطروحة:
              </div>
              <div _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  بنیة البحث:
                  <span _ngcontent-cand-demande-inscription=""></span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  المؤسسة:
                  <span _ngcontent-cand-demande-inscription=""></span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  تكوین الدكتوراه :
                  <span _ngcontent-cand-demande-inscription=""></span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  الأستاذ المشرف الأول :
                  <span _ngcontent-cand-demande-inscription=""></span>
                </h5>
                <div className="two_columns" _ngcontent-cand-demande-inscription="">
                  <h5 _ngcontent-cand-demande-inscription="">
                    {"الھاتف: "}
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                  <h5 _ngcontent-cand-demande-inscription="">
                    البرید الالكتروني :
                    <span _ngcontent-cand-demande-inscription=""></span>
                  </h5>
                </div>
              </div>
              <h5 _ngcontent-cand-demande-inscription="">
                الأستاذ المشرف الثاني:
                <span _ngcontent-cand-demande-inscription=""></span>
              </h5>
              <div className="two_columns" _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  {"الھاتف: "}
                  <span _ngcontent-cand-demande-inscription=""></span>
                </h5>
                <h5 _ngcontent-cand-demande-inscription="">
                  البرید الالكتروني :
                  <span _ngcontent-cand-demande-inscription=""></span>
                </h5>
              </div>
              <h5 _ngcontent-cand-demande-inscription="">
                عنوان الأطروحة: :
              </h5>
              <h5 _ngcontent-cand-demande-inscription=""></h5>
            </div>
          </main>
          <div id="date_text" _ngcontent-cand-demande-inscription="">
            <h5 _ngcontent-cand-demande-inscription="">
              فاس في:
              <span _ngcontent-cand-demande-inscription=""></span>
            </h5>
          </div>
          <section id="date_text_1" _ngcontent-cand-demande-inscription="">
            <div className="div_equal" _ngcontent-cand-demande-inscription="">
              <h5 _ngcontent-cand-demande-inscription="">
                المشرف الأول على الأطروحة
              </h5>
            </div>
            <div className="div_equal_1" _ngcontent-cand-demande-inscription="">
              <h5 _ngcontent-cand-demande-inscription="">
                المسؤول عن بنیة البحث
              </h5>
              <br _ngcontent-cand-demande-inscription="" />
              <br _ngcontent-cand-demande-inscription="" />
              <br _ngcontent-cand-demande-inscription="" />
              <br _ngcontent-cand-demande-inscription="" />
              <br _ngcontent-cand-demande-inscription="" />
              <br _ngcontent-cand-demande-inscription="" />
              <br _ngcontent-cand-demande-inscription="" />
              <br _ngcontent-cand-demande-inscription="" />
              <div _ngcontent-cand-demande-inscription="">
                <h5 _ngcontent-cand-demande-inscription="">
                  {"رئیس المؤسسة المحتضنة للتكوین "}
                </h5>
              </div>
            </div>
            <div className="div_equal" _ngcontent-cand-demande-inscription="">
              <h5 _ngcontent-cand-demande-inscription="">
                مدیر مركز الدراسات بالدكتوراه
              </h5>
            </div>
          </section>
        </div>
      </div>
    </app-demande-inscription>
  );
}
