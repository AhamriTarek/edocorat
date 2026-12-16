// Port de src/app/public/components/laboratoires/laboratoires.component.{ts,html,css} (Angular, LaboratoiresComponent)
// Sélecteur Angular : [app-laboratoires] — élément hôte reproduit ci-dessous.
import { useEffect, useRef, useState } from 'react';
import './Laboratoires.css';
import { getLabos } from '../../../services/public/httpService';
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

export default function Laboratoires({ as: Host = 'div', className, ...hostAttrs }) {
  const [laboratoires, setLaboratoires] = useState([]);
  const carouselRef = useRef(null);
  useCarouselRide(carouselRef);

  // ngOnInit
  useEffect(() => {
    getLabos().then(res => {
      setLaboratoires(res.results);
    });
  }, []);

  return (
    <Host app-laboratoires="" className={className} {...hostAttrs}>
      <div ref={carouselRef} className="carousel slide m-3" id="carouselExampleCaptions" data-bs-ride="carousel" _ngcontent-pub-laboratoires="">
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev" _ngcontent-pub-laboratoires="">
          <span className="carousel-control-prev-icon text-primary" aria-hidden="true" _ngcontent-pub-laboratoires=""></span>
          <span className="visually-hidden" _ngcontent-pub-laboratoires="">
            Previous
          </span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next" _ngcontent-pub-laboratoires="">
          <span className="carousel-control-next-icon" aria-hidden="true" _ngcontent-pub-laboratoires=""></span>
          <span className="visually-hidden text-primary" _ngcontent-pub-laboratoires="">
            Next
          </span>
        </button>
        <h3 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3" _ngcontent-pub-laboratoires="">
          {"Laboratoires de recherche a l'USMBA"}
        </h3>
        <div className="carousel-inner" _ngcontent-pub-laboratoires="">
          {(laboratoires)?.map((labo, i, __list) => {
            const first = i === 0; const last = i === __list.length - 1; const isEven = i % 2 === 0; const isOdd = i % 2 === 1;
            return (
            <div key={i} className={ngClass("carousel-item", getSliderClass(first,last,isEven,isOdd))} _ngcontent-pub-laboratoires="">
              <img className="d-block shadow w-100 img-thumbnail img-bordered" src="/assets/images/labo/pic4.png" alt="/assets/images/labo/pic4.png" style={{ height: "73vh" }} _ngcontent-pub-laboratoires="" />
              <div className="carousel-caption d-none d-md-block" _ngcontent-pub-laboratoires="">
                <p className="bg-white mt-3 my-3 border-start border-end border-primary border-3 text-start p-3 rounded text-color text-center fs-3" _ngcontent-pub-laboratoires="">
                  <span className="bg-color" _ngcontent-pub-laboratoires="">
                    {labo.initialLabo}
                  </span>
                  {labo.nomLaboratoire}
                </p>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </Host>
  );
}
