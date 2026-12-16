// Port de src/app/core/candidat/components/postuler/postuler.component.{ts,html,css} (Angular, PostulerComponent)
// Sélecteur Angular : app-postuler — élément hôte reproduit ci-dessous.
import './Postuler.css';
import ChoisirSujets from '../choisir-sujets/ChoisirSujets';

export default function Postuler({ className, ...hostAttrs }) {

  return (
    <app-postuler className={className} {...hostAttrs}>
      <div className="container-fluid" _ngcontent-cand-postuler="">
        <ChoisirSujets className="col-12" _ngcontent-cand-postuler="" />
        <div className="col-12" app-sujets="" _ngcontent-cand-postuler=""></div>
      </div>
    </app-postuler>
  );
}
