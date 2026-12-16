// Port de src/app/public/components/formations/formations.component.{ts,html,css} (Angular, FormationsComponent)
// Sélecteur Angular : [app-formations] — élément hôte reproduit ci-dessous.
import { useEffect, useRef, useState } from 'react';
import './Formations.css';
import { getForms } from '../../../services/public/httpService';
import { useCarouselRide } from '../../../shared/bootstrap/bootstrap';
import { ngClass } from '../../../utils/ng';

function getSliderClass(first, last, isEven, isOdd) {
  return {
    active: first,
    lastactive: last,
    even: isEven,
    odd: isOdd,
  };
}

export default function Formations({ as: Host = 'div', className, ...hostAttrs }) {
  const [formations, setFormations] = useState([]);
  const carouselRef = useRef(null);
  useCarouselRide(carouselRef);

  // ngOnInit
  useEffect(() => {
    getForms().then(res => {
      setFormations(res.results);
    });
  }, []);

  return (
    <Host app-formations="" className={className} {...hostAttrs}>
      <div ref={carouselRef} className="carousel slide m-3" id="carouselExampleCaptions" data-bs-ride="carousel" _ngcontent-pub-formations="">
        <h3 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3" _ngcontent-pub-formations="">
          {"Formations Doctorales a l'USMBA"}
        </h3>
        <div className="carousel-inner" _ngcontent-pub-formations="">
          {(formations)?.map((formation, i, __list) => {
            const first = i === 0; const last = i === __list.length - 1; const isEven = i % 2 === 0; const isOdd = i % 2 === 1;
            return (
            <div key={i} className={ngClass("carousel-item", getSliderClass(first,last,isEven,isOdd))} _ngcontent-pub-formations="">
              <img className="d-block shadow w-100 img-thumbnail img-bordered" src="/assets/images/conseils/color-background.jpg" alt="/assets/images/labo/pic4.png" style={{ height: "73vh" }} _ngcontent-pub-formations="" />
              <div className="carousel-caption d-none d-md-block" _ngcontent-pub-formations="">
                <p className="bg-white mt-3 my-3 border-start border-end border-primary border-3 text-start p-3 rounded text-color text-center fs-3" _ngcontent-pub-formations="">
                  <span className="bg-color" _ngcontent-pub-formations="">
                    {formation.titre}
                  </span>
                  <span className="bg-primary text-light m-1 p-1 border border-radius" _ngcontent-pub-formations="">
                    {formation.initiale}
                  </span>
                </p>
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev" _ngcontent-pub-formations="">
                <span className="carousel-control-prev-icon text-primary" aria-hidden="true" _ngcontent-pub-formations=""></span>
                <span className="text-white fw-bold fs-23 p-3 btn btn-primary" _ngcontent-pub-formations="">
                  {"<"}
                </span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next" _ngcontent-pub-formations="">
                <span className="carousel-control-next-icon" aria-hidden="true" _ngcontent-pub-formations=""></span>
                <span className="text-white fw-bold fs-23 p-3 btn btn-primary" _ngcontent-pub-formations="">
                  {">"}
                </span>
              </button>
            </div>
            );
          })}
        </div>
      </div>
    </Host>
  );
}
