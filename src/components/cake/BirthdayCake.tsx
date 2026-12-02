import { useEffect, useState, type CSSProperties } from 'react';
import { CakeCutting } from './CakeCutting';
import cakePhoto from './cake-photo.png';

type CakeState = 'candle' | 'smoke' | 'cut' | 'serving' | 'done';

export function BirthdayCake({ playSound }: { playSound: (sound: 'blow' | 'slice' | 'celebrate') => void }) {
  const [state, setState] = useState<CakeState>('candle');

  useEffect(() => {
    if (state !== 'smoke' && state !== 'serving') return;
    const timer = window.setTimeout(() => setState(state === 'smoke' ? 'cut' : 'done'), state === 'smoke' ? 1500 : 750);
    return () => window.clearTimeout(timer);
  }, [state]);

  const blow = () => {
    if (state !== 'candle') return;
    setState('smoke');
    playSound('blow');
  };

  const cut = () => {
    if (state !== 'cut') return;
    setState('serving');
    playSound('slice');
  };

  return <section className={`birthday-cake-section cake-${state}`} aria-labelledby="cake-title">
    <div className="candle-glow" aria-hidden="true" />
    <div className="cake-story">
      <p className="eyebrow">A MOMENT, JUST FOR YOU</p>
      <h2 id="cake-title">Before the next<br /><em>chapter begins...</em></h2>
      <p className="wish-prompt">Close your eyes.<br />Make a wish.</p>
      <div className="cake-action" aria-live="polite">
        {state === 'candle' ? <button className="gold-button" onClick={blow}>Blow the candle &amp; make your wish</button>
          : state === 'done' ? <>
            <h3>Happy Birthday, Megha!</h3>
            <p>Here’s to another year of dreams, adventures and beautiful memories.</p>
          </> : <>
            <h3>Now, cut your birthday cake!</h3>
            <p>Swipe from the top to the bottom of the cake.</p>
          </>}
      </div>
    </div>
    <div className="cake-display">
      <CakeCutting photo={cakePhoto} state={state} onCut={cut} />
      {state === 'done' && <div className="cake-confetti" aria-hidden="true">
        {Array.from({ length: 44 }, (_, index) => <i key={index} style={{
          '--x': `${(index * 37) % 100}%`,
          '--dx': `${(index * 47) % 180 - 90}px`,
          '--fall': `${850 + (index * 89) % 1000}ms`,
          '--delay': `${(index * 31) % 430}ms`,
        } as CSSProperties} />)}
        {Array.from({ length: 8 }, (_, index) => <b key={index} style={{
          '--spark-x': `${8 + (index * 37) % 86}%`,
          '--spark-y': `${14 + (index * 29) % 75}%`,
          '--delay': `${index * 95}ms`,
        } as CSSProperties} />)}
      </div>}
    </div>
    <p className="cake-footnote">A SMALL CELEBRATION OF A VERY BIG LIFE{state !== 'candle' ? ' · WISH MADE' : ''}</p>
  </section>;
}
