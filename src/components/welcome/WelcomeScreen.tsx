import { useRef, useState } from 'react';
import { Atmosphere } from './Atmosphere';
import { AlloyWheelTrail } from '../shared/AlloyWheelTrail';

const ferrariBody = '/assets/images/cars/ferrari-44-body.png';
const frontWheel = '/assets/images/cars/ferrari-44-front-wheel.png';
const rearWheel = '/assets/images/cars/ferrari-44-rear-wheel.png';

export function WelcomeScreen({ onComplete }: { onComplete: () => void }) {
  const [departing, setDeparting] = useState(false);
  const [black, setBlack] = useState(false);
  const carRef = useRef<HTMLDivElement>(null);
  const frontWheelRef = useRef<HTMLImageElement>(null);
  const rearWheelRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const depart = async () => {
    if (departing) return;
    setDeparting(true);
    const copy = contentRef.current?.querySelectorAll<HTMLElement>(
      'h1, .welcome-message, .welcome-signature, .welcome-button',
    ) ?? [];
    if (reducedMotion) {
      copy.forEach(element => element.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }));
      await new Promise(resolve => window.setTimeout(resolve, 260));
      setBlack(true);
      await new Promise(resolve => window.setTimeout(resolve, 320));
      onComplete();
      return;
    }

    await new Promise(resolve => window.setTimeout(resolve, 280));
    const car = carRef.current;
    const carWidth = car?.getBoundingClientRect().width ?? 260;
    // The uploaded photograph faces left. Its lettering stays legible, so it
    // drives naturally off the left side instead of being mirrored backwards.
    const travel = (window.innerWidth + carWidth) / 2 + 8;
    const wheelRotation = (distance: number, diameter: number) => distance / (Math.PI * diameter) * 360;
    const frontTurns = wheelRotation(travel, carWidth * 138 / 1028);
    const rearTurns = wheelRotation(travel, carWidth * 122 / 1028);
    const pathOffsets = [0, 0.28, 0.66, 1];
    const driveFrames = pathOffsets.map((offset) => ({
      offset,
      transform: `translate3d(${-travel * offset}px,0,0)`,
    }));
    const spinFrames = (rotation: number) => pathOffsets.map(offset => ({
      offset,
      transform: `rotate(${-rotation * offset}deg)`,
    }));
    const drive = car?.animate(
      driveFrames,
      { duration: 1450, easing: 'cubic-bezier(.56,.02,.94,.48)', fill: 'forwards' },
    );
    const frontSpin = frontWheelRef.current?.animate(spinFrames(frontTurns), {
      duration: 1450, easing: 'cubic-bezier(.56,.02,.94,.48)', fill: 'forwards',
    });
    const rearSpin = rearWheelRef.current?.animate(spinFrames(rearTurns), {
      duration: 1450, easing: 'cubic-bezier(.56,.02,.94,.48)', fill: 'forwards',
    });
    const fades = [...copy].map(element => element.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 900, delay: 250, easing: 'ease-in', fill: 'forwards' },
    ));
    await Promise.all([
      drive?.finished.catch(() => undefined),
      frontSpin?.finished.catch(() => undefined),
      rearSpin?.finished.catch(() => undefined),
      ...fades.map(fade => fade.finished.catch(() => undefined)),
    ]);
    setBlack(true);
    await new Promise(resolve => window.setTimeout(resolve, 320));
    onComplete();
  };

  return <main className={`welcome-screen${black ? ' welcome-black' : ''}`}>
    {black && <div className="welcome-transition-overlay" aria-hidden="true" />}
    {!black && <>
      <Atmosphere />
      <AlloyWheelTrail scene="welcome" />
      <section className={`welcome-content${departing ? ' is-departing' : ''}`} ref={contentRef}>
        <h1>Hii Megha.. 🏎️</h1>
        <p className="welcome-message">We made a little surprise for you</p>
        <p className="welcome-signature">— Sruthi &amp; Shanu &amp; Havya &amp; Pandu</p>
        <div className="ferrari-stage">
          <div className="ferrari-car" ref={carRef} role="img" aria-label="Red Ferrari Formula 1 car, number 44">
            <span className="ferrari-shadow" aria-hidden="true" />
            <img className="ferrari-body" src={ferrariBody} alt="" draggable={false} />
            <img ref={frontWheelRef} className="ferrari-wheel ferrari-wheel-front" src={frontWheel} alt="" draggable={false} />
            <img ref={rearWheelRef} className="ferrari-wheel ferrari-wheel-rear" src={rearWheel} alt="" draggable={false} />
          </div>
        </div>
        <button className="welcome-button" type="button" onClick={depart} disabled={departing}>
          Open your surprise <span aria-hidden="true">→</span>
        </button>
      </section>
    </>}
  </main>;
}
