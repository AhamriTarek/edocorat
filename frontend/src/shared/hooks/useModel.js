// Les composants Angular modifient leurs propriétés sur place (tableaux, Map, indicateurs) puis
// laissent la détection de changements redessiner la vue. useModel reproduit ce fonctionnement :
// un objet « composant » stable que les gestionnaires modifient, et detectChanges() pour redessiner.
import { useReducer, useState } from 'react';

/** @returns {[object, () => void]} [modèle modifiable, detectChanges] */
export function useModel(factory) {
  const [model] = useState(factory);
  const [, detectChanges] = useReducer(x => x + 1, 0);
  return [model, detectChanges];
}
