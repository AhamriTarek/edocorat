// Raisons de fermeture de NgbModal (ModalDismissReasons de ng-bootstrap).
export const ModalDismissReasons = Object.freeze({ BACKDROP_CLICK: 0, ESC: 1 });

/** Texte « Dismissed … » de getDismissReason() des composants Angular. */
export function getDismissReason(reason) {
  if (reason === ModalDismissReasons.ESC) return 'by pressing ESC';
  if (reason === ModalDismissReasons.BACKDROP_CLICK) return 'by clicking on a backdrop';
  return `with: ${reason}`;
}
