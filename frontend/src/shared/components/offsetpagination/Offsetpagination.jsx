// Port de src/app/shared/components/offsetpagination/offsetpagination.component.{ts,html,css} (Angular, OffsetpaginationComponent)
// Sélecteur Angular : app-offsetpagination — élément hôte reproduit ci-dessous.
import { useState } from 'react';
import { jsHref } from '../../../utils/ng';

/**
 * @param {{ itemsCount?: number, itemsPerPage?: number, indexChange?: (offset: number) => void }} props
 * indexChange : équivalent de l'@Output() indexChange (reçoit l'offset de la page cliquée).
 */
export default function Offsetpagination({ itemsCount = 0, itemsPerPage = 0, indexChange, className, ...hostAttrs }) {
  // ngOnInit : liste des numéros de page calculée une seule fois
  const [indexes] = useState(() => {
    const list = [];
    for (let i = 1; i <= Math.ceil(itemsCount / itemsPerPage); i++) list.push(i);
    return list;
  });
  const [currentIndex, setCurrentIndex] = useState(1);

  /** Clic sur un numéro : émet l'offset de la page (index commençant à 0). */
  const onClick = index => {
    if (index + 1 === currentIndex) return;
    indexChange?.(index * itemsPerPage);
    setCurrentIndex(index + 1);
  };

  return (
    <app-offsetpagination className={className} {...hostAttrs}>
      {(indexes.length > 0) && (
        <div>
          <ul className="pagination d-flex flex-wrap">
            {(indexes)?.map((i, idx) => (
              <li key={idx} className="page-item">
                <a className="page-link" {...jsHref("javascript:void(0)")} onClick={() => { onClick(i - 1) }} style={{ backgroundColor: i == currentIndex ? 'blue' : '#fff', color: i == currentIndex ? '#fff' : 'blue' }}>
                  {i}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </app-offsetpagination>
  );
}
