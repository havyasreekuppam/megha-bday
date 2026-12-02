import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';

type Point = { x: number; y: number };
type Gesture = { id: number; start: Point; furthestY: number };

export function CakeCutting({ photo, state, onCut }: {
  photo: string;
  state: 'candle' | 'smoke' | 'cut' | 'serving' | 'done';
  onCut: () => void;
}) {
  const [line, setLine] = useState<Point[]>([]);
  const [split, setSplit] = useState(50);
  const gesture = useRef<Gesture | null>(null);
  const finished = state === 'serving' || state === 'done';
  const position = (event: PointerEvent<HTMLDivElement>) => {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    return { x: (event.clientX - left) / width * 100, y: (event.clientY - top) / height * 100 };
  };
  const cancel = () => {
    gesture.current = null;
    setLine([]);
  };
  const begin = (event: PointerEvent<HTMLDivElement>) => {
    if (state !== 'cut' || gesture.current || !event.isPrimary || event.button !== 0) return;
    const point = position(event);
    if (point.y > 21 || point.x < 24 || point.x > 76) return;
    gesture.current = { id: event.pointerId, start: point, furthestY: point.y };
    setLine([point]);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const active = gesture.current;
    if (!active || event.pointerId !== active.id) return;
    const point = position(event);
    if (point.x < 12 || point.x > 88 || Math.abs(point.x - active.start.x) > 20 || point.y < active.furthestY - 12) {
      cancel();
      return;
    }
    active.furthestY = Math.max(active.furthestY, point.y);
    if (point.y >= 89) {
      setSplit(15 + active.start.x * .7);
      cancel();
      onCut();
      return;
    }
    setLine(points => [...points.slice(-159), point]);
  };

  return <div className={`cake-workspace${finished ? ' cake-finished' : ''}`} style={{ '--split': `${split}%` } as CSSProperties}>
    <img className="cake-image cake-half-left" src={photo} alt="Two-tier chocolate birthday cake for Megha" draggable={false} />
    <img className="cake-image cake-half-right" src={photo} alt="" draggable={false} />
    <div className={`birthday-candle${state !== 'candle' ? ' candle-out' : ''}`} aria-label={state === 'candle' ? 'Lit birthday candle' : 'Extinguished birthday candle'}>
      <i className="candle-flame" /><i className="candle-smoke" /><i className="cake-reflection" />
    </div>
    {state === 'cut' && <div className="knife-area" role="button" tabIndex={0}
      aria-label="Swipe down from the top to cut the cake, or press Enter"
      onPointerDown={begin} onPointerMove={move} onPointerUp={cancel} onPointerCancel={cancel} onLostPointerCapture={cancel}
      onKeyDown={event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (!event.repeat) onCut();
      }}>
      <svg className="cut-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={line.map(point => `${point.x},${point.y}`).join(' ')} />
      </svg>
    </div>}
  </div>;
}
