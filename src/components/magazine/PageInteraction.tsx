import { type CSSProperties } from 'react';
import { magazine, type MagazinePage, type MagazineSong } from '../../config/magazine';

type Props = {
  page: MagazinePage;
  answer: string;
  onAnswer: (answer: string) => void;
  playing: MagazineSong | null;
  progress?: number;
  onSong: (song: MagazineSong) => void;
};

export function PageInteraction({ page, answer, onAnswer, playing, progress, onSong }: Props) {
  const action = page.interaction;
  if (!action) return null;

  return <div className="printed-art-interaction" style={{ '--art-ratio': page.width / page.height } as CSSProperties}>
    {action === 'reminder' ? <>
      {['Yes', 'Okay'].map(label => <button key={label} type="button"
        className={`printed-hotspot reminder-${label.toLowerCase()}`}
        aria-label={label} aria-pressed={answer === label} onClick={() => onAnswer(label)} />)}
    </> : <>
      <button type="button" className={`printed-hotspot song-${action}`}
        aria-label={`${playing === action ? 'Pause' : 'Play'} ${magazine.songs[action].title}`}
        onClick={() => onSong(action)}>
        {playing === action && <span className="printed-pause-icon" aria-hidden="true" />}
      </button>
      {action === 'manasa' && progress !== undefined && <div className="printed-audio-progress"
        role="progressbar" aria-label="Manasa playback progress" aria-valuenow={Math.round(progress * 100)}>
        <i style={{ left: `${progress * 100}%` }} />
      </div>}
    </>}
  </div>;
}
