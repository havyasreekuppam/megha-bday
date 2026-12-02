import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -80, y: -80 });
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState('');

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener('change', update);
    const move = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      const target = event.target;
      if (!(target instanceof Element)) return;
      const next = target.closest('.knife-area,.magazine-book,.birthday-hero,.final-celebration');
      setVariant(next?.matches('.knife-area') ? 'cursor-knife' : next?.matches('.magazine-book') ? 'cursor-book' : next ? 'cursor-car' : '');
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      media.removeEventListener('change', update);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  if (!enabled) return null;
  return <span className={`custom-cursor ${variant}`} style={{ left: position.x, top: position.y }} aria-hidden="true" />;
}
