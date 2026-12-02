import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

type SoundName = 'ignition' | 'page' | 'blow' | 'slice' | 'celebrate';
type AudioApi = { begin: () => void; play: (sound: SoundName) => void };

export function useAudioController(): AudioApi & { muted: boolean; toggle: () => void } {
  const context = useRef<AudioContext | null>(null);
  const mutedRef = useRef(true);
  const [muted, setMuted] = useState(true);

  const getContext = useCallback(() => {
    if (!context.current && 'AudioContext' in window) context.current = new AudioContext();
    return context.current;
  }, []);

  const begin = useCallback(() => {
    const audio = getContext();
    if (audio?.state === 'suspended') void audio.resume();
    mutedRef.current = false;
    setMuted(false);
  }, [getContext]);

  const play = useCallback((sound: SoundName) => {
    const audio = getContext();
    if (!audio || mutedRef.current) return;
    if (audio.state === 'suspended') void audio.resume();
    const frequencies: Record<SoundName, number> = { ignition: 72, page: 640, blow: 210, slice: 150, celebrate: 880 };
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = sound === 'ignition' ? 'sawtooth' : 'sine';
    oscillator.frequency.setValueAtTime(frequencies[sound], audio.currentTime);
    if (sound === 'ignition') oscillator.frequency.exponentialRampToValueAtTime(38, audio.currentTime + 0.35);
    gain.gain.setValueAtTime(0.0001, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(sound === 'ignition' ? 0.09 : 0.025, audio.currentTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + (sound === 'ignition' ? 0.5 : 0.18));
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + (sound === 'ignition' ? 0.51 : 0.19));
  }, [getContext]);

  useEffect(() => () => { void context.current?.close(); }, []);
  const toggle = () => setMuted(value => {
    mutedRef.current = !value;
    return !value;
  });
  return { begin, play, muted, toggle };
}

export function AudioController({ muted, toggle }: { muted: boolean; toggle: () => void }) {
  return <button className="sound-toggle" onClick={toggle} aria-label={muted ? 'Unmute sound' : 'Mute sound'} aria-pressed={!muted}>
    {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
    <span>{muted ? 'SOUND OFF' : 'SOUND ON'}</span>
  </button>;
}
