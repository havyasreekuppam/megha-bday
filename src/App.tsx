import { useState } from 'react';
import { CarLoadingScreen } from './components/intro/CarLoadingScreen';
import { WelcomeScreen } from './components/welcome/WelcomeScreen';
import { CelebrationScene } from './components/celebration/CelebrationScene';

export default function App() {
  const [scene, setScene] = useState<'loading' | 'welcome' | 'celebration'>('loading');
  if (scene === 'loading') return <CarLoadingScreen onComplete={() => setScene('welcome')} />;
  if (scene === 'welcome') return <WelcomeScreen onComplete={() => setScene('celebration')} />;
  return <CelebrationScene onReset={() => setScene('loading')} />;
}
