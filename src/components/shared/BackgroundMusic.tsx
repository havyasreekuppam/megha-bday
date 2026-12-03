import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import song from '../../../song/vidssave.com Formula 1 — Hans Zimmer (OST F1 Movie) _ Live by Imperial Orchestra 128KBPS.mp3?url';

export function BackgroundMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const optedOut = useRef(false);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const player = audio.current;
    if (!player?.paused) return;
    void player.play().catch(() => {});
  };

  useEffect(() => {
    const start = (event: Event) => {
      if (event.defaultPrevented || optedOut.current) return;
      if (event.target instanceof Node && button.current?.contains(event.target)) return;
      if (event instanceof PointerEvent && (!event.isPrimary || event.button !== 0)) return;
      if (event instanceof KeyboardEvent && (event.repeat || event.altKey || event.ctrlKey || event.metaKey || ['Tab', 'Shift', 'Alt', 'Control', 'Meta', 'Escape'].includes(event.key))) return;
      play();
    };

    // A touch pointerup is a user activation on mobile Safari.
    const events = ['pointerup', 'click', 'keydown'] as const;
    for (const event of events) window.addEventListener(event, start, true);
    return () => {
      for (const event of events) window.removeEventListener(event, start, true);
    };
  }, []);

  const toggle = () => {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      optedOut.current = true;
      player.pause();
    } else {
      optedOut.current = false;
      play();
    }
  };

  return <>
    <audio ref={audio} src={song} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button ref={button} type="button" className="background-music-toggle" onClick={toggle}
      aria-label={playing ? 'Mute background music' : 'Unmute background music'}>
      {playing ? <Volume2 size={19} aria-hidden="true" /> : <VolumeX size={19} aria-hidden="true" />}
    </button>
  </>;
}
