// Port de src/app/core/directeur-pole/components/pole-communiquer/pole-communiquer.component.{ts,html,css} (Angular, PoleCommuniquerComponent)
// Sélecteur Angular : app-pole-communiquer — élément hôte reproduit ci-dessous.
import { useState } from 'react';
import { publierListeAttente as publierListeAttenteRequest, publierListePrincipale as publierListePrincipaleRequest, publierSujet as publierSujetRequest } from '../../../../services/pole/poleServices';
import Alert from '../../../../shared/components/alert/Alert';

export default function PoleCommuniquer({ className, ...hostAttrs }) {
  const [alert, setAlert] = useState(undefined);
  const publierSujet = () => {
    setAlert({ type: 'loading', message: 'loading' });
    publierSujetRequest()
      .then(() => {
        setAlert({ type: 'success', message: 'publier avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };
  const publierListePrincipale = () => {
    setAlert({ type: 'loading', message: 'loading' });
    publierListePrincipaleRequest()
      .then(() => {
        setAlert({ type: 'success', message: 'publier avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };
  const publierListeAttente = () => {
    setAlert({ type: 'loading', message: 'loading' });
    publierListeAttenteRequest()
      .then(() => {
        setAlert({ type: 'success', message: 'publier avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  return (
    <app-pole-communiquer className={className} {...hostAttrs}>
      {(alert) && (
        <Alert data={alert} />
      )}
      <div className="container col-lg-12" style={{ marginTop: "30px" }}>
        <div className="accordion" id="accordionExample">
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingOne">
              <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                {" Sujets "}
              </button>
            </h2>
            <div className="accordion-collapse collapse show" id="collapseOne" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
              <div className="accordion-body">
                <form className="row g-3" onSubmit={($event) => { $event.preventDefault(); }} noValidate>
                  <div className="col-md-4">
                    <h5>
                      Sujets
                    </h5>
                  </div>
                  <div className="col-md-4">
                    <div className="form-check form-switch">
                      <label className="form-check-label me-2" htmlFor="flexSwitchCheckDefault">
                        {"Publier "}
                      </label>
                      <button className="btn btn-primary btn-confirmer" type="button" onClick={() => { publierSujet() }}>
                        {" confirmer "}
                      </button>
                    </div>
                    {/* <div class="input-group"> <h5 class="publier">Publier </h5> <div class="switch"> <input type="checkbox" id="publierSujets" data-id-prof="$ prof.idProfesseur "/> <label for="publierSujets"></label> </div> </div> */}
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingTwo">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                {" Liste Principale "}
              </button>
            </h2>
            <div className="accordion-collapse collapse" id="collapseTwo" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
              <div className="accordion-body">
                <form className="row g-3" onSubmit={($event) => { $event.preventDefault(); }} noValidate>
                  <div className="col-md-4">
                    <h5>
                      Liste Principale
                    </h5>
                  </div>
                  <div className="col-md-4">
                    <a href="/candidat/listes_principales" download="" style={{ fontSize: "19px", textDecoration: "none" }}>
                      <i className="fas fa-download"></i>
                      Télécharger
                    </a>
                  </div>
                  <div className="col-md-4">
                    <div className="form-check form-switch">
                      <label className="form-check-label me-2" htmlFor="flexSwitchCheckChecked">
                        {"Publier "}
                      </label>
                      <button className="btn btn-primary btn-confirmer" type="submit" onClick={() => { publierListePrincipale() }}>
                        {" confirmer "}
                      </button>
                    </div>
                    {/* <div class="input-group"> <h5 class="publier">Publier </h5> <div class="switch"> <input type="checkbox" id="publierSujets" data-id-prof="$ prof.idProfesseur "/> <label for="publierSujets"></label> </div> </div> */}
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingThree">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                {" Liste D'attente "}
              </button>
            </h2>
            <div className="accordion-collapse collapse" id="collapseThree" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
              <div className="accordion-body">
                <form className="row g-3" onSubmit={($event) => { $event.preventDefault(); }} noValidate>
                  <div className="col-md-4">
                    <h5>
                      {"Liste D'attente"}
                    </h5>
                  </div>
                  <div className="col-md-4">
                    <a href="/candidat/listes_attentes" download="" style={{ fontSize: "19px", textDecoration: "none" }}>
                      <i className="fas fa-download"></i>
                      {" Télécharger"}
                    </a>
                  </div>
                  <div className="col-md-4">
                    <div className="form-check form-switch">
                      <label className="form-check-label me-2" htmlFor="flexSwitchCheckChecked">
                        {"Publier "}
                      </label>
                      <button className="btn btn-primary btn-confirmer" type="submit" onClick={() => { publierListeAttente() }}>
                        {" confirmer "}
                      </button>
                    </div>
                    {/* <div class="input-group"> <h5 class="publier">Publier </h5> <div class="switch"> <input type="checkbox" id="publierSujets" data-id-prof="$ prof.idProfesseur "/> <label for="publierSujets"></label> </div> </div> */}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </app-pole-communiquer>
  );
}
