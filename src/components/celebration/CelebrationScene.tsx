import { useEffect, useRef, useState } from 'react';
import { CelebrationAtmosphere } from './CelebrationAtmosphere';
import { Balloons } from './Balloons';
import { DecorativeStrings } from './DecorativeStrings';
import { GoldenConfetti } from './GoldenConfetti';
import { GoldDust } from './GoldDust';
import { AlloyWheelTrail } from '../shared/AlloyWheelTrail';
import { BirthdayMagazine } from '../magazine/BirthdayMagazine';
import { PersonalWishes } from '../wishes/PersonalWishes';
import { BirthdayCake } from '../cake/BirthdayCake';
import { FinalCelebration } from '../ending/FinalCelebration';
import { useAudioController } from '../shared/AudioController';
import './CelebrationScene.css';

export function CelebrationScene({ onReset }: { onReset: () => void }) {
  const audio = useAudioController();
  const [stringsVisible, setStringsVisible] = useState(false);
  const [bulbsOn, setBulbsOn] = useState(false);
  const [messageLevel, setMessageLevel] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [settled, setSettled] = useState(false);

  const celebration = useRef<HTMLElement>(null);
  const [celebrationVisible, setCelebrationVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setCelebrationVisible(entry.intersectionRatio >= .01), { threshold: .01 });
    if (celebration.current) observer.observe(celebration.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timeline: Array<[number, () => void]> = [
      [1000, () => setStringsVisible(true)],
      [2200, () => setBulbsOn(true)],
      [2800, () => setMessageLevel(1)],
      [3500, () => setMessageLevel(2)],
      [4000, () => setMessageLevel(3)],
      [4500, () => setCelebrating(true)],
      [12500, () => setSettled(true)],
    ];
    const timers = timeline.map(([delay, action]) => window.setTimeout(action, delay));
    return () => timers.forEach(window.clearTimeout);
  }, []);

  return <main
    className="celebration-screen"
    aria-label="Megha's 25th birthday surprise"
    data-strings-visible={stringsVisible}
    data-bulbs-lit={bulbsOn}
    data-message-level={messageLevel}
    data-celebrating={celebrating}
    data-settled={settled}
  >
    <CelebrationAtmosphere ambient={stringsVisible} />
    <AlloyWheelTrail scene="celebration" />
    <section ref={celebration} className="celebration-stage" aria-label="Birthday celebration">
      <GoldDust visible={stringsVisible} />
      <DecorativeStrings visible={stringsVisible} bulbsOn={bulbsOn} />
      <section className="birthday-copy" aria-live="polite">
        {messageLevel >= 1 && <p className="birthday-copy-heading">Happy 25th Birthday</p>}
        {messageLevel >= 2 && <h1 className="birthday-copy-name">Megha</h1>}
        {messageLevel >= 3 && <p className="birthday-copy-wish">Enjoy your day, Megha.<br />You deserve it!</p>}
      </section>
      <Balloons active={celebrating && celebrationVisible} clusterVisible={stringsVisible} />
      {celebrating && <GoldenConfetti />}
    </section>
    <BirthdayMagazine />
    <PersonalWishes />
    <BirthdayCake playSound={sound => { audio.begin(); audio.play(sound); }} />
    <FinalCelebration onReset={onReset} />
  </main>;
}
