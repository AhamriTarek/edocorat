// Accès aux composants JavaScript de Bootstrap 5.1.3 (bundle chargé une seule fois dans main.jsx,
// comme "node_modules/bootstrap/dist/js/bootstrap.bundle.js" dans angular.json).
import { useEffect } from 'react';
import bootstrapBundle from 'bootstrap/dist/js/bootstrap.bundle.js';

export const bootstrap = bootstrapBundle;

/**
 * Carrousel avec data-bs-ride="carousel" : Bootstrap ne le démarre qu'à l'événement « load » de la
 * fenêtre. Dans l'Angular, ces carrousels existent déjà à ce moment-là et défilent donc tout seuls ;
 * ce hook reproduit ce démarrage (pause() puis cycle(), comme Carousel.carouselInterface).
 */
export function useCarouselRide(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getAttribute('data-bs-ride') !== 'carousel') return undefined;
    const carousel = bootstrap.Carousel.getOrCreateInstance(el);
    carousel.pause();
    carousel.cycle();
    return () => carousel.dispose();
  }, [ref]);
}
