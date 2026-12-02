import { useEffect } from 'react';
import { X } from 'lucide-react';
import { birthday } from '../../config/birthday';

export function HiddenLetter({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  return <div className="letter-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <article className="letter-envelope" role="dialog" aria-modal="true" aria-labelledby="letter-title">
      <button className="letter-close" onClick={onClose} aria-label="Close letter"><X size={18} /></button>
      <div className="wax-seal">M</div>
      <p className="eyebrow">FOR YOUR EYES ONLY</p>
      <h2 id="letter-title">A note for you.</h2>
      <p className="letter-body">{birthday.letter}</p>
      <p className="letter-signature">With love, always.</p>
    </article>
  </div>;
}
