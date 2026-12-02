import { RotateCcw } from 'lucide-react';
import { birthday } from '../../config/birthday';
import { AssetImage } from '../shared/AssetImage';

export function FinalCelebration({ onReset }: { onReset: () => void }) {
  return <section className="final-celebration" id="ending" aria-labelledby="ending-title">
    <div className="final-horizon" aria-hidden="true" />
    <div className="departing-car" aria-hidden="true"><AssetImage src="/assets/images/cars/car-front.svg" fallback="/assets/images/memories/memory-placeholder.svg" alt="" /></div>
    <p className="eyebrow">THE JOURNEY CONTINUES</p>
    <h2 id="ending-title">Happy 25th Birthday,<br /><em>{birthday.name}.</em></h2>
    <p className="final-message">{birthday.final}</p>
    <p className="final-day">Today is yours.<br />Go enjoy your day and make it unforgettable.</p>
    <p className="final-date">{birthday.date.toUpperCase()} <i /> MADE ESPECIALLY FOR YOU</p>
    <button className="outline-button" onClick={onReset}><RotateCcw size={14} /> EXPERIENCE AGAIN</button>
  </section>;
}
