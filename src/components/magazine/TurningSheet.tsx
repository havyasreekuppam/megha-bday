import { type ReactNode } from 'react';

const stripCount = 28;

export function TurningSheet({ position, front, reverse }: {
  position: number;
  front: ReactNode;
  reverse: ReactNode;
}) {
  const lift = Math.sin(Math.PI * position);
  let x = 0;
  let z = 0;

  // Integrate the sheet from the binding outwards, keeping its arc length fixed.
  return <div className="printed-sheet" aria-hidden="true">
    {Array.from({ length: stripCount }, (_, index) => {
      const along = (index + .5) / stripCount;
      const angle = Math.PI * position + lift * (along - .42) * 1.65;
      const left = x;
      const depth = z;
      x += Math.cos(angle) / stripCount;
      z += Math.sin(angle) / stripCount;
      const shade = lift * (.05 + .22 * Math.abs(Math.sin(angle)));
      return <div className="printed-strip" key={index} style={{
        width: `${100 / stripCount}%`,
        transform: `translate3d(calc(var(--page-width) * ${left}),0,calc(var(--page-width) * ${depth})) rotateY(${-angle}rad)`,
      }}>
        <div className="printed-strip-face">
          <div className="printed-strip-copy" style={{ left: `calc(var(--page-width) * ${-index / stripCount})` }}>{front}</div>
          <div className="printed-strip-shadow" style={{ opacity: shade }} />
        </div>
        <div className="printed-strip-face printed-strip-reverse">
          <div className="printed-strip-copy" style={{ left: `calc(var(--page-width) * ${-(stripCount - 1 - index) / stripCount})` }}>{reverse}</div>
          <div className="printed-strip-shadow" style={{ opacity: shade }} />
        </div>
      </div>;
    })}
  </div>;
}
