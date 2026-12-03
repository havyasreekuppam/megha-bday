import { useState } from 'react';
import { CarLoadingScreen } from './components/intro/CarLoadingScreen';
import { WelcomeScreen } from './components/welcome/WelcomeScreen';
import { CelebrationScene } from './components/celebration/CelebrationScene';
import { BackgroundMusic } from './components/shared/BackgroundMusic';

export default function App() {
  const [scene, setScene] = useState<'loading' | 'welcome' | 'celebration'>('loading');
  return <>
    <BackgroundMusic />
    {scene === 'loading' ? <CarLoadingScreen onComplete={() => setScene('welcome')} />
      : scene === 'welcome' ? <WelcomeScreen onComplete={() => setScene('celebration')} />
      : <CelebrationScene onReset={() => setScene('loading')} />}
  </>;
}
