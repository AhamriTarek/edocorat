// Port de src/app/core/directeur-labo/components/sujet-tree/sujet-tree.component.{ts,html,css} (Angular, SujetTreeComponent)
// Sélecteur Angular : app-sujet-tree — élément hôte reproduit ci-dessous.
import { useState } from 'react';
import { ngClass } from '../../../../utils/ng';

/** @param {{ profNom: string, sujets: object[], selectedSujetsIds: number[], sujetClicked: (s: object) => void }} props */
export default function SujetTree({ profNom, sujets, selectedSujetsIds, sujetClicked, className, ...hostAttrs }) {
  const [expand, setExpand] = useState(false);
  const onExpandToggle = () => setExpand(e => !e);
  const onSujetClick = s => sujetClicked?.(s);

  return (
    <app-sujet-tree className={className} {...hostAttrs}>
      <h6 className={ngClass("bg-white", { "position-sticky": expand })} style={{ top: 0 }}>
        <span className="btn btn-primary" onClick={() => { onExpandToggle() }}>
          {expand ? "-" : "+"}
        </span>
        <span className="ms-2">
          {profNom}
        </span>
      </h6>
      {(expand) && (
        <div className="mx-3">
          {(sujets)?.map((s, i) => (
            <p key={i} className={ngClass(null, { "d-none": selectedSujetsIds.indexOf(s.id) > -1 })} style={{cursor: 'pointer'}} onClick={() => { onSujetClick(s) }}>
              {s.titre}
            </p>
          ))}
        </div>
      )}
    </app-sujet-tree>
  );
}
