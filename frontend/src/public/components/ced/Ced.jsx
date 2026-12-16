// Port de src/app/public/components/ced/ced.component.{ts,html,css} (Angular, CedComponent)
// Sélecteur Angular : [app-ced] — élément hôte reproduit ci-dessous.

export default function Ced({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-ced="" className={className} {...hostAttrs}>
      <div className="section-area section-sp2 popular-courses-bx" id="ced">
        <div className="container">
          <div className="row">
            <div className="col-md-20 heading-bx left">
              <h2 className="title-head">
                {"Le doctorat "}
                <span>
                  {" a l'USMBA"}
                </span>
              </h2>
            </div>
          </div>
          <div className="row">
            <div className="courses-carousel owl-carousel owl-btn-1 col-12 p-lr0">
              <div className="item">
                <div className="cours-bx">
                  <div className="action-box">
                    <img src="/assets/images/ced/ced.jpg" alt="" />
                    <a className="btn" href="#">
                      {"plus d'info"}
                    </a>
                  </div>
                  <div className="info-bx text-center">
                    <h5>
                      <a href="#">
                        CED
                      </a>
                    </h5>
                    <span>
                      {"Centre d'études doctorales"}
                    </span>
                  </div>
                  <div className="cours-more-info"></div>
                </div>
              </div>
              <div className="item">
                <div className="cours-bx">
                  <div className="action-box">
                    <img src="/assets/images/ced/image_8.jpg" alt="" />
                    <a className="btn" href="#">
                      {"plus d'info"}
                    </a>
                  </div>
                  <div className="info-bx text-center">
                    <h5>
                      <a href="#">
                        {"Pole d'études doctorales "}
                      </a>
                    </h5>
                    <span>
                      USMBA POLE
                    </span>
                  </div>
                  <div className="cours-more-info"></div>
                </div>
              </div>
              <div className="item">
                <div className="cours-bx">
                  <div className="action-box">
                    <img src="/assets/images/ced/labo.jpg" alt="" />
                    <a className="btn" href="#">
                      {"plus d'info"}
                    </a>
                  </div>
                  <div className="info-bx text-center">
                    <h5>
                      <a href="#labo">
                        Labo
                      </a>
                    </h5>
                    <span>
                      Laboratoires
                    </span>
                  </div>
                  <div className="cours-more-info"></div>
                </div>
              </div>
              <div className="item">
                <div className="cours-bx">
                  <div className="action-box">
                    <img src="/assets/images/ced/fd.jpg" alt="" />
                    <a className="btn" href="#">
                      {"plus d'info"}
                    </a>
                  </div>
                  <div className="info-bx text-center">
                    <h5>
                      <a href="#formations">
                        formation doctorale
                      </a>
                    </h5>
                    <span>
                      {" formations"}
                    </span>
                  </div>
                  <div className="cours-more-info"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Host>
  );
}
