import { useRef, useState } from 'react';
import { magazine, type MagazineSong } from '../../config/magazine';

export function useMagazineAudio() {
  const audio = useRef<HTMLAudioElement>(null);
  const track = useRef<MagazineSong | null>(null);
  const [playing, setPlaying] = useState<MagazineSong | null>(null);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('');

  const pause = () => audio.current?.pause();
  const sync = () => {
    const player = audio.current;
    if (!player) return;
    setPlaying(player.paused || player.ended ? null : track.current);
    setProgress(Number.isFinite(player.duration) && player.duration > 0 ? player.currentTime / player.duration : 0);
  };

  const toggle = async (song: MagazineSong) => {
    const player = audio.current;
    if (!player) return;
    setMessage('');
    const { src, title } = magazine.songs[song];
    if (!src) {
      setMessage(`${title} audio is unavailable.`);
      return;
    }
    if (track.current === song && !player.paused) {
      pause();
      return;
    }
    if (track.current !== song) {
      pause();
      track.current = song;
      player.src = src;
      setProgress(0);
    }
    try {
      await player.play();
    } catch (error) {
      if (track.current === song && !(error instanceof DOMException && error.name === 'AbortError')) {
        setMessage(`${title} could not be played.`);
      }
    }
  };

  return {
    pause, toggle, playing, progress, message, track, clearMessage: () => setMessage(''),
    element: {
      ref: audio, preload: 'none', onPlay: sync, onPause: sync, onEnded: sync,
      onTimeUpdate: sync, onDurationChange: sync, onEmptied: sync,
    },
  };
}
