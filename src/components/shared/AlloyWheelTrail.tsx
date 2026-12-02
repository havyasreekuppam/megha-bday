import { useEffect, useRef } from 'react';

type Track = { x: number; y: number; angle: number; born: number };

/** Shared cursor/trail, using the original Welcome page tread geometry. */
export function AlloyWheelTrail({ scene = 'welcome' }: { scene?: 'welcome' | 'celebration' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    const tracks: Track[] = [];
    const pointer = { lastX: 0, lastY: 0, distance: 0, rotation: 0, active: false };
    let width = 0;
    let height = 0;
    let frame = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const move = (event: PointerEvent) => {
      const x = event.clientX;
      const y = event.clientY;
      if (!pointer.active) {
        pointer.lastX = x;
        pointer.lastY = y;
        pointer.active = true;
      } else {
        const dx = x - pointer.lastX;
        const dy = y - pointer.lastY;
        const distance = Math.hypot(dx, dy);
        if (distance > 0) {
          pointer.rotation += distance * 360 / (2 * Math.PI * 11);
          const angle = Math.atan2(dy, dx);
          let nextMark = 22 - pointer.distance;
          while (nextMark <= distance) {
            const progress = nextMark / distance;
            const markX = pointer.lastX + dx * progress;
            const markY = pointer.lastY + dy * progress;
            const born = performance.now();
            for (const side of [-1, 1]) {
              const offsetX = Math.cos(angle + Math.PI / 2) * side * 5;
              const offsetY = Math.sin(angle + Math.PI / 2) * side * 5;
              tracks.push({ x: markX + offsetX, y: markY + offsetY, angle, born });
            }
            nextMark += 22;
          }
          pointer.distance = (pointer.distance + distance) % 22;
        }
        pointer.lastX = x;
        pointer.lastY = y;
      }
      const wheel = document.querySelector<HTMLElement>('.alloy-cursor');
      if (wheel) {
        wheel.style.transform = `translate3d(${x - 12}px, ${y - 12}px, 0) rotate(${pointer.rotation}deg)`;
        wheel.style.opacity = '1';
      }
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const draw = () => {
      frame = 0;
      context.clearRect(0, 0, width, height);
      const now = performance.now();
      for (let i = tracks.length - 1; i >= 0; i -= 1) {
        const track = tracks[i];
        const age = now - track.born;
        if (age > 1550) { tracks.splice(i, 1); continue; }
        const fade = (1 - age / 1550) * 0.28;
        context.save();
        context.translate(track.x, track.y);
        context.rotate(track.angle);
        context.strokeStyle = `rgba(170,180,188,${fade})`;
        context.lineWidth = 1.1;
        context.lineCap = 'round';
        for (let row = -4; row <= 4; row += 1) {
          context.beginPath();
          context.moveTo(row * 2.3 - 1.4, -3.2);
          context.lineTo(row * 2.3, 0);
          context.lineTo(row * 2.3 - 1.4, 3.2);
          context.stroke();
        }
        context.restore();
      }
      if (tracks.length) frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('resize', resize);
    document.body.classList.add('alloy-cursor-enabled');
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', resize);
      document.body.classList.remove('alloy-cursor-enabled');
    };
  }, []);

  return <>
    <canvas ref={canvasRef} className={`alloy-trail-canvas alloy-trail-${scene}`} aria-hidden="true" />
    <div className="alloy-cursor" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10.8" fill="#090a0b" stroke="#4b5054" strokeWidth="1.1" />
        <circle cx="12" cy="12" r="7.9" fill="#16191c" stroke="#92999e" strokeWidth=".8" />
        <g stroke="#d5d9db" strokeWidth="1.35" strokeLinecap="round"><path d="M12 4.8v4.5M18.8 8.1l-3.9 2.3M18.8 15.9l-3.9-2.3M12 19.2v-4.5M5.2 15.9l3.9-2.3M5.2 8.1l3.9 2.3" /></g>
        <circle cx="12" cy="12" r="2.2" fill="#aeb4b8" stroke="#eff1f2" strokeWidth=".6" />
      </svg>
    </div>
  </>;
}
