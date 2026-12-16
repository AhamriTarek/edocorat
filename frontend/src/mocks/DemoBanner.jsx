// Bandeau discret affiché en bas de page quand le mode démo est actif (VITE_USE_MOCK=true).
import { USE_MOCK } from '../config/env';

const style = {
  position: 'fixed',
  left: '50%',
  bottom: '4px',
  transform: 'translateX(-50%)',
  zIndex: 2000,
  padding: '1px 10px',
  borderRadius: '999px',
  background: 'rgba(0, 53, 86, 0.75)',
  color: '#fff',
  font: '11px/1.6 system-ui, sans-serif',
  pointerEvents: 'none',
  whiteSpace: 'nowrap',
};

export default function DemoBanner() {
  if (!USE_MOCK) return null;
  return (
    <div className="edoc-demo-banner" role="note" style={style}>
      Mode démo — données fictives
    </div>
  );
}
