// Port de src/app/public/components/details/details.component.{ts,html,css} (Angular, DetailsComponent)
// Sélecteur Angular : app-details — élément hôte reproduit ci-dessous.
import './Details.css';

export default function Details({ className, ...hostAttrs }) {

  return (
    <app-details className={className} {...hostAttrs}>
      <div className="container mt-5" _ngcontent-pub-details="">
        <div className="row" _ngcontent-pub-details="">
          <div className="col-lg-6 col-md-6 col-sm-12" _ngcontent-pub-details="">
            <img className="shadow rounded" src="/assets/images/description/USMBA.jpeg" alt="" _ngcontent-pub-details="" />
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 text-start" _ngcontent-pub-details="">
            <p className="mt-3 text-color" _ngcontent-pub-details="">
              {" L’USMBA dispose d’un pôle des études doctorales constitué de trois centres d'études doctorales thématiques offrant des formations doctorales de haut niveau dans de nombreuses disciplines : "}
            </p>
            <ul className="list-group" _ngcontent-pub-details="">
              <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                {" Sciences et Techniques et Sciences Médicales "}
              </li>
              <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                {" Lettres "}
              </li>
              <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                {" Sciences Humaines "}
              </li>
              <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                {" Arts et Sciences de l'Education"}
              </li>
              <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                {" Sciences Juridiques , Sociales et Gestion"}
              </li>
            </ul>
          </div>
        </div>
        <div className="row mt-5" _ngcontent-pub-details="">
          <div className="col-6 rounded shadow" _ngcontent-pub-details="">
            <table className="table table-hover" _ngcontent-pub-details="">
              <thead _ngcontent-pub-details="">
                <tr _ngcontent-pub-details="">
                  <th scope="col" _ngcontent-pub-details="">
                    Pole
                  </th>
                  <th scope="col" _ngcontent-pub-details="">
                    Etablissement
                  </th>
                </tr>
              </thead>
              <tbody _ngcontent-pub-details="">
                <tr _ngcontent-pub-details="">
                  <td _ngcontent-pub-details="">
                    <span className="text-primary fw-bold" _ngcontent-pub-details="">
                      {" Sciences et Techniques et Sciences Médicales "}
                    </span>
                  </td>
                  <td _ngcontent-pub-details="">
                    <ul className="list-group" _ngcontent-pub-details="">
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" FST "}
                      </li>
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" EST "}
                      </li>
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" ENS"}
                      </li>
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" ENSA "}
                      </li>
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" FMP"}
                      </li>
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" FS"}
                      </li>
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" FPD"}
                      </li>
                    </ul>
                  </td>
                </tr>
                <tr _ngcontent-pub-details="">
                  <td _ngcontent-pub-details="">
                    <span className="text-primary fw-bold" _ngcontent-pub-details="">
                      {" Lettres , Sciences Humaines et Arts et Sciences de l'Education "}
                    </span>
                  </td>
                  <td _ngcontent-pub-details="">
                    <ul className="list-group" _ngcontent-pub-details="">
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" ENS "}
                      </li>
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" FPD "}
                      </li>
                    </ul>
                  </td>
                </tr>
                <tr _ngcontent-pub-details="">
                  <td _ngcontent-pub-details="">
                    <span className="text-primary fw-bold" _ngcontent-pub-details="">
                      Sciences Juridiques , Sociales et Gestion
                    </span>
                  </td>
                  <td _ngcontent-pub-details="">
                    <ul className="list-group" _ngcontent-pub-details="">
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" FSJES "}
                      </li>
                      <li className="list-group-item text-primary fw-bold" _ngcontent-pub-details="">
                        {" ENCG "}
                      </li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="col-6 mt-3" _ngcontent-pub-details="">
            <iframe className="align-self-stretch d-flex" src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13225.565669467345!2d-4.9798763!3d34.0338293!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb2267a390c6fbdf0!2sUniversit%C3%A9%20Sidi%20Mohamed%20Ben%20Abdellah!5e0!3m2!1sfr!2sma!4v1635204731311!5m2!1sfr!2sma" allowFullScreen style={{ width: "100%", minWidth: "100%", minHeight: "400px" }} _ngcontent-pub-details=""></iframe>
          </div>
        </div>
      </div>
    </app-details>
  );
}
