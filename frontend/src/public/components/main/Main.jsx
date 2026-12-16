// Port de src/app/public/components/main/main.component.{ts,html,css} (Angular, MainComponent)
// Sélecteur Angular : [app-main] — élément hôte reproduit ci-dessous.
import './Main.css';
import Calendrier from '../calendrier/Calendrier';
import Conseils from '../conseils/Conseils';
import Description from '../description/Description';
import Formations from '../formations/Formations';
import Laboratoires from '../laboratoires/Laboratoires';
import Welcome from '../welcome/Welcome';

export default function Main({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-main="" className={className} {...hostAttrs}>
      <div className="bg" _ngcontent-pub-main="">
        <Welcome _ngcontent-pub-main="" />
        <Description className="col-lg-10 m-auto" _ngcontent-pub-main="" />
        <Calendrier className="col-lg-10 m-auto" _ngcontent-pub-main="" />
        <Formations className="col-lg-10 m-auto" _ngcontent-pub-main="" />
        <Laboratoires className="col-lg-10 m-auto" _ngcontent-pub-main="" />
        <Conseils className="col-lg-10 m-auto" _ngcontent-pub-main="" />
      </div>
    </Host>
  );
}
