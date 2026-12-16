// Port de src/app/shared/components/search/search.component.{ts,html,css} (Angular, SearchComponent)
// Sélecteur Angular : [app-search] — élément hôte reproduit ci-dessous.
import './Search.css';

export default function Search({ as: Host = 'div', className, ...hostAttrs }) {

  return (
    <Host app-search="" className={className} {...hostAttrs}>
      <section className="filter-wrapper" _ngcontent-sh-search="">
        <div className="keyword-wrapper" _ngcontent-sh-search="">
          <input type="text" id="keyword" placeholder="Search for ..." autoFocus _ngcontent-sh-search="" />
        </div>
        <ul className="filter-select" _ngcontent-sh-search="">
          <li className="filter-select-list" _ngcontent-sh-search="">
            <img src="" alt="" width="50" height="50" _ngcontent-sh-search="" />
            <p className="country-name" _ngcontent-sh-search=""></p>
            <span className="tags" _ngcontent-sh-search=""></span>
          </li>
        </ul>
      </section>
    </Host>
  );
}
