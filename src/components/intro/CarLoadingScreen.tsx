import { useEffect, useRef, useState } from 'react';
import './CarLoadingScreen.css';

const lightsOff = '/assets/images/cars/bugatti-front-lights-off.png';
const lightsOn = '/assets/images/cars/bugatti-front-lights-on.png';
const nextScene = '/assets/images/cars/car-front.svg';

type Phase = 'loading' | 'text-out' | 'headlights' | 'blackout';

function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
    if (image.complete) resolve();
  });
}

export function CarLoadingScreen({ onComplete }: { onComplete: () => void }) {
  const carRef = useRef<HTMLDivElement>(null);
  const lightsOnRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const blackoutRef = useRef<HTMLDivElement>(null);
  const hasCompleted = useRef(false);
  const [phase, setPhase] = useState<Phase>('loading');

  useEffect(() => {
    const priorOverflow = document.body.style.overflow;
    const priorRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    let cancelled = false;
    let completed = false;
    const animations: Animation[] = [];
    const timers = new Map<number, () => void>();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const wait = (ms: number) => new Promise<void>((resolve) => {
      let timer = 0;
      timer = window.setTimeout(() => {
        timers.delete(timer);
        resolve();
      }, ms);
      timers.set(timer, resolve);
    });

    const animate = (element: Element | null, keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
      if (!element) return Promise.resolve();
      const animation = element.animate(keyframes, options);
      animations.push(animation);
      return animation.finished.catch(() => undefined);
    };

    const runSequence = async () => {
      await Promise.all([
        preloadImage(lightsOff),
        preloadImage(lightsOn),
        preloadImage(nextScene),
        wait(2500),
      ]);
      if (cancelled) return;

      setPhase('text-out');
      await animate(copyRef.current, [
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(7px)' },
      ], { duration: 300, easing: 'ease', fill: 'forwards' });
      if (cancelled) return;

      setPhase('headlights');
      await animate(lightsOnRef.current, [
        { opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { opacity: 0, offset: 0.42 },
        { opacity: 1, offset: 0.62 },
        { opacity: 0, offset: 0.8 },
        { opacity: 1 },
      ], { duration: reducedMotion ? 250 : 1200, easing: 'ease-in-out', fill: 'forwards' });
      if (cancelled) return;

      setPhase('blackout');
      await animate(blackoutRef.current, [
        { opacity: 0 },
        { opacity: 1 },
      ], { duration: reducedMotion ? 200 : 300, easing: 'ease-in', fill: 'forwards' });
      if (cancelled || hasCompleted.current) return;
      completed = true;
      hasCompleted.current = true;
      document.body.style.overflow = priorOverflow;
      document.documentElement.style.overflow = priorRootOverflow;
      onComplete();

    };

    void runSequence();
    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
      timers.forEach((resolve, timer) => {
        window.clearTimeout(timer);
        resolve();
      });
      timers.clear();
      document.body.style.overflow = priorOverflow;
      document.documentElement.style.overflow = priorRootOverflow;
      if (!completed) hasCompleted.current = false;
    };
  }, [onComplete]);

  return (
    <section className="car-loading-screen" aria-label="Loading Meghaa's birthday experience" data-phase={phase}>
      <div className="car-loading-composition">
        <div className="car-loading-car" ref={carRef}>
          <img className="car-loading-photo" src={lightsOff} alt="Black Bugatti photographed from the front" fetchPriority="high" draggable={false} />
          <img className="car-loading-headlight-state" src={lightsOn} alt="" aria-hidden="true" ref={lightsOnRef} draggable={false} />
        </div>
        <div className="car-loading-copy" ref={copyRef} aria-live="polite">
          <p>Loading your surprise...</p>
          <div className="car-loading-dots" aria-hidden="true"><i /><i /><i /></div>
        </div>
      </div>
      <div className="car-loading-blackout" ref={blackoutRef} aria-hidden="true" />
    </section>
  );
}
