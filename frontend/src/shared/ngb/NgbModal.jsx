// Equivalent de NgbModal.open(content, options) de @ng-bootstrap/ng-bootstrap 12 :
//   <ngb-modal-backdrop class="modal-backdrop fade show"> + <ngb-modal-window class="d-block modal fade show">
//   > .modal-dialog > .modal-content (= le contenu du <ng-template>), ajoutés à <body>,
//   classe « modal-open » sur <body>, fermeture par Échap ou clic sur le fond (comme ng-bootstrap).
// Utilisation :
//   <NgbModal show={open} ariaLabelledBy="modal-basic-title" onClose={res => …} onDismiss={reason => …}>
//     {modal => (<> <div className="modal-header">… <button onClick={() => modal.dismiss('Cross click')} …</>)}
//   </NgbModal>
import { createPortal } from 'react-dom';
import { useEffect, useRef } from 'react';
import { ModalDismissReasons } from './ngbModalReasons';

export default function NgbModal({ show, children, ariaLabelledBy, onClose, onDismiss, size, centered, scrollable, windowClass }) {
  const mouseDownTarget = useRef(null);
  const windowRef = useRef(null);
  const modal = {
    // fermeture différée d'un tour de boucle : le clic sur « confirmer » (modal.close) doit laisser
    // partir l'événement submit du formulaire avant que la fenêtre ne soit retirée du DOM
    // (ng-bootstrap garde la fenêtre pendant sa transition de fermeture)
    close: result => setTimeout(() => onClose?.(result), 0),
    dismiss: reason => setTimeout(() => onDismiss?.(reason), 0),
  };

  useEffect(() => {
    if (!show) return undefined;
    document.body.classList.add('modal-open');
    const onKey = e => { if (e.key === 'Escape' && !e.defaultPrevented) onDismiss?.(ModalDismissReasons.ESC); };
    document.addEventListener('keyup', onKey);
    windowRef.current?.focus();
    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keyup', onKey);
    };
  }, [show, onDismiss]);

  if (!show) return null;
  const dialogClass = ['modal-dialog', size ? `modal-${size}` : '', centered ? 'modal-dialog-centered' : '', scrollable ? 'modal-dialog-scrollable' : '']
    .filter(Boolean).join(' ');
  return createPortal(
    <>
      <ngb-modal-backdrop class="modal-backdrop fade show" style={{ zIndex: 1050 }}></ngb-modal-backdrop>
      <ngb-modal-window
        ref={windowRef}
        class={`d-block modal fade show${windowClass ? ' ' + windowClass : ''}`}
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby={ariaLabelledBy}
        style={{ zIndex: 1055 }}
        onMouseDown={e => { mouseDownTarget.current = e.target; }}
        onClick={e => {
          // clic sur le fond (hors boîte de dialogue) : ne ferme que si le clic a commencé et fini sur le fond
          if (e.target === e.currentTarget && mouseDownTarget.current === e.currentTarget) onDismiss?.(ModalDismissReasons.BACKDROP_CLICK);
          mouseDownTarget.current = null;
        }}
      >
        <div className={dialogClass} role="document">
          <div className="modal-content">{typeof children === 'function' ? children(modal) : children}</div>
        </div>
      </ngb-modal-window>
    </>,
    document.body,
  );
}

