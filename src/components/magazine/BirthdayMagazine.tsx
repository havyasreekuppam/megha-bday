import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { magazine } from '../../config/magazine';
import { PageInteraction } from './PageInteraction';
import { useMagazineAudio } from './useMagazineAudio';
import { TurningSheet } from './TurningSheet';
import './BirthdayMagazine.css';

const mobileQuery = '(max-width: 700px), (pointer: coarse) and (max-width: 900px)';
const pages = magazine.pages;
const finalFace = pages.length + (pages.length % 2) + 1;
const pageImage = (face: number) => face === 0 ? magazine.cover : face === finalFace ? magazine.backCover : pages[face - 1]?.src;
const number = (face: number) => String(face).padStart(2, '0');

function PageFace({ face }: { face: number }) {
  if (face === 0) return <img className="printed-cover" src={magazine.cover} alt="Vol. 25. Birthday Edition. Celebrating 25 Years of Megha. More Life, More Adventures." draggable={false} />;
  if (face === finalFace) return <img className="printed-cover printed-back" src={magazine.backCover} alt="Here’s to Chapter 25. Bigger goals. Greater adventures." draggable={false} />;
  const page = pages[face - 1];
  return page ? <img className="printed-cover printed-artwork" src={page.src} alt={page.alt} draggable={false} /> : null;
}

type Turn = { from: number; to: number; progress: number };
type Gesture = { id: number; startX: number; startY: number; width: number; direction: number; progress: number };

export function BirthdayMagazine() {
  const [mobile, setMobile] = useState(() => matchMedia(mobileQuery).matches);
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [answer, setAnswer] = useState('');
  const section = useRef<HTMLElement>(null);
  const audio = useMagazineAudio();
  const audioElement = audio.element.ref;
  const gesture = useRef<Gesture | null>(null);
  const animating = useRef(false);
  const frame = useRef(0);
  const last = mobile ? finalFace : (finalFace + 1) / 2;
  const restingFace = mobile ? page : page === 0 ? 0 : page === last ? finalFace : 2 * page;
  const ends = (index: number) => index === 0 ? -.5 : index === last ? .5 : 0;

  useEffect(() => {
    const media = matchMedia(mobileQuery);
    const update = () => {
      cancelAnimationFrame(frame.current);
      animating.current = false;
      gesture.current = null;
      audioElement.current?.pause();
      setTurn(null);
      setPage(current => media.matches ? Math.min(2 * current, finalFace) : Math.ceil(current / 2));
      setMobile(media.matches);
    };
    media.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
      cancelAnimationFrame(frame.current);
    };
  }, [audioElement]);

  useEffect(() => {
    const first = mobile ? page - 1 : page * 2 - 3;
    const last = mobile ? page + 1 : page * 2 + 2;
    for (let face = Math.max(0, first); face <= Math.min(last, finalFace); face++) {
      const src = pageImage(face);
      if (src) new Image().src = src;
    }
  }, [mobile, page]);

  useEffect(() => {
    const player = audioElement.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .25) player?.pause();
    }, { threshold: .25 });
    if (section.current) observer.observe(section.current);
    return () => {
      observer.disconnect();
      player?.pause();
    };
  }, [audioElement]);

  const animate = (direction: number, progress = 0, complete = true) => {
    const to = page + direction;
    if (animating.current || to < 0 || to > last) return;
    audio.pause();
    audio.clearMessage();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (complete) setPage(to);
      setTurn(null);
      return;
    }
    animating.current = true;
    const start = performance.now();
    const end = complete ? 1 : 0;
    const duration = Math.max(180, 880 * Math.abs(end - progress));
    setTurn({ from: page, to, progress });
    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = elapsed * elapsed * (3 - 2 * elapsed);
      if (elapsed < 1) {
        setTurn({ from: page, to, progress: progress + (end - progress) * eased });
        frame.current = requestAnimationFrame(tick);
        return;
      }
      if (complete) setPage(to);
      setTurn(null);
      animating.current = false;
    };
    frame.current = requestAnimationFrame(tick);
  };

  const begin = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || animating.current || gesture.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const direction = mobile ? 0 : page === 0 ? 1 : page === last ? -1 : x < .21 ? -1 : x > .79 ? 1 : 0;
    if (!mobile && !direction) return;
    gesture.current = { id: event.pointerId, startX: event.clientX, startY: event.clientY, width: bounds.width / (mobile || page === 0 || page === last ? 1 : 2), direction, progress: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const drag = gesture.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = drag.startX - event.clientX;
    if (!drag.progress && Math.abs(dx) < 7) return;
    if (!drag.direction && Math.abs(dx) > Math.abs(event.clientY - drag.startY)) drag.direction = Math.sign(dx);
    const to = page + drag.direction;
    if (!drag.direction || to < 0 || to > last) return;
    drag.progress = Math.max(0, Math.min(.99, dx * drag.direction / (drag.width * (mobile ? .8 : 1.5))));
    if (drag.progress > 0) audio.pause();
    setTurn({ from: page, to, progress: drag.progress });
  };

  const release = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const drag = gesture.current;
    if (!drag || drag.id !== event.pointerId) return;
    gesture.current = null;
    const click = !cancelled && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 7;
    if (click && page === 0) animate(1);
    else if (click && drag.direction) animate(drag.direction);
    else if (drag.direction && (drag.progress || turn)) animate(drag.direction, drag.progress, !cancelled && drag.progress > (mobile ? .18 : .38));
  };

  const low = turn ? Math.min(turn.from, turn.to) : page;
  const pose = turn ? (turn.to > turn.from ? turn.progress : 1 - turn.progress) : 0;
  const shift = mobile ? -.5 : turn ? ends(low) + (ends(low + 1) - ends(low)) * pose : ends(page);
  const leftFace = turn ? 2 * low - 1 : page === last ? finalFace : restingFace - 1;
  const rightFace = turn ? 2 * (low + 1) : restingFace;
  const lowerMobileFace = turn ? turn.to > turn.from ? turn.to : turn.from : page;
  const showLeft = !mobile && (turn ? low > 0 : page > 0);
  const showRight = mobile || (turn ? low + 1 < last : page < last);
  const backCoverVisible = page === last || turn?.to === last;
  const onePage = mobile || page === 0 || page === last;

  const visibleFaces = mobile ? [page] : page === 0 || page === last ? [] : [restingFace - 1, restingFace];
  const pageLabel = page === 0 ? 'Cover' : page === last ? 'Back cover'
    : `${visibleFaces.filter(face => face <= pages.length).map(number).join('–')} / ${number(pages.length)}`;

  return <section ref={section} className="birthday-magazine" id="magazine" aria-labelledby="magazine-heading" style={{
    '--cover-ratio': magazine.coverWidth / magazine.coverHeight,
  } as CSSProperties}
    onKeyDown={event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      if (!event.repeat && !gesture.current) animate(event.key === 'ArrowRight' ? 1 : -1);
    }}>
    <audio {...audio.element} />
    <h2 id="magazine-heading">A Little Something for You</h2>
    <div className="printed-book" data-back-cover={backCoverVisible} data-mobile={mobile} data-turning={!!turn} data-page={page}>
      <div className="printed-spine" style={{ left: `calc(50% + var(--page-width) * ${shift})` }}>
        {showLeft && <div className="printed-page printed-left"><PageFace face={leftFace} /></div>}
        {showRight && <div className="printed-page printed-right"><PageFace face={mobile ? lowerMobileFace : rightFace} /></div>}
        {turn && <>
          <div className="printed-moving-shadow" style={{
            opacity: Math.sin(Math.PI * pose) * .62,
            transform: `translate3d(calc(var(--page-width) * ${.32 * Math.cos(Math.PI * pose)}),0,.5px)`,
          }} />
          <TurningSheet position={pose} front={<PageFace face={mobile ? low : low * 2} />} reverse={<PageFace face={mobile ? low + 1 : low * 2 + 1} />} />
        </>}
      </div>
      <div className="printed-interaction" data-single={onePage} tabIndex={0}
        aria-label={page === 0 ? 'Magazine cover. Press Enter or the right arrow to open.' : 'Magazine pages. Use the left and right arrows to turn pages.'}
        onKeyDown={event => {
          if (page === 0 && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            animate(1);
          }
        }}
        onPointerDown={begin} onPointerMove={move} onPointerUp={release}
        onPointerCancel={event => release(event, true)} onLostPointerCapture={event => release(event, true)} />
      {!turn && visibleFaces.map((face, index) => {
        const artwork = pages[face - 1];
        if (!artwork || !('interaction' in artwork)) return null;
        return <div className="printed-interaction-page" key={face} style={{ left: mobile ? '0' : index === 0 ? '0' : '50%' }}>
          <PageInteraction page={artwork} answer={answer} onAnswer={setAnswer}
            playing={audio.playing} progress={audio.track.current === 'manasa' ? audio.progress : undefined}
            onSong={song => { void audio.toggle(song); }} />
        </div>;
      })}
    </div>
    <p className="printed-instruction" aria-live="polite">{page === 0 ? 'Click the cover to open' : visibleFaces.some(face => face === 2) && answer ? `Reminder acknowledged: ${answer}.`
      : visibleFaces.some(face => face === 3 || face === 6) ? audio.message || '\u00a0' : '\u00a0'}</p>
    <nav className="printed-controls" aria-label="Magazine page controls">
      <button type="button" disabled={page === 0 || !!turn} onClick={() => { if (!gesture.current) animate(-1); }}>← Previous Page</button>
      <span className="printed-page-indicator" aria-live="polite">{pageLabel}</span>
      <button type="button" disabled={page === last || !!turn} onClick={() => { if (!gesture.current) animate(1); }}>{page === 0 ? 'Open Magazine' : 'Next Page →'}</button>
    </nav>
  </section>;
}
