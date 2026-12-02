import { useEffect, useRef } from 'react';

type Particle = { x: number; y: number; size: number; speed: number; drift: number; alpha: number; phase: number };

/** Welcome-only ambient layer. Cursor and tyre tracks live in AlloyWheelTrail. */
export function Atmosphere({ ambient = true, muted = false }: { ambient?: boolean; muted?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || !ambient) return;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particles: Particle[] = [];
    let width = 0, height = 0, frame = 0;
    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = innerWidth; height = innerHeight;
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles.length = 0;
      for (let i = 0; i < (width <= 760 ? 18 : 38); i++) particles.push({
        x: Math.random() * width, y: Math.random() * height,
        size: .7 + Math.random(), speed: .08 + Math.random() * .2,
        drift: -.12 + Math.random() * .24, alpha: .16 + Math.random() * .4,
        phase: Math.random() * Math.PI * 2,
      });
    };
    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reduceMotion) {
          p.y -= p.speed; p.x += p.drift;
          if (p.y < -3) { p.y = height + 3; p.x = Math.random() * width; }
          if (p.x < -3) p.x = width + 3; if (p.x > width + 3) p.x = -3;
        }
        const twinkle = reduceMotion ? 1 : .82 + Math.sin(time * .0007 + p.phase) * .18;
        context.fillStyle = `rgba(220,226,232,${p.alpha * twinkle})`;
        context.fillRect(p.x, p.y, p.size, p.size);
      }
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };
    resize(); frame = requestAnimationFrame(draw);
    addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', resize); };
  }, [ambient]);
  return <>
    <canvas ref={canvasRef} className={`welcome-atmosphere${ambient ? '' : ' welcome-atmosphere-hidden'}${muted ? ' ambience-muted' : ''}`} aria-hidden="true" />
    {ambient && <>
      <svg className="smoke-filter-defs" aria-hidden="true" focusable="false"><filter id="procedural-smoke" x="-20%" y="-40%" width="140%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.045" numOctaves="3" seed="8" result="noise"/><feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.72  0 0 0 0 0.74  0 0 0 0 0.77  .34 .34 .34 0 0" result="clouds"/><feDisplacementMap in="clouds" in2="noise" scale="45" xChannelSelector="R" yChannelSelector="G" result="wisps"/><feGaussianBlur in="wisps" stdDeviation="12"/></filter></svg>
      <div className={`welcome-smoke${muted ? ' ambience-muted' : ''}`} aria-hidden="true"><i/><i/></div>
    </>}
  </>;
}
