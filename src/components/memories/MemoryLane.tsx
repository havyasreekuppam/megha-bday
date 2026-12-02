import { birthday } from '../../config/birthday';
import { assets } from '../shared/assets';
import { AssetImage } from '../shared/AssetImage';

export function MemoryLane() {
  return <section className="memories-section" aria-labelledby="memories-heading">
    <header className="section-heading memory-heading"><p className="eyebrow">THE ROAD SO FAR · 2001—2026</p><h2 id="memories-heading">Some miles are<br /><em>worth remembering.</em></h2><p className="memory-hint">SWIPE OR SCROLL TO EXPLORE <span aria-hidden="true">→</span></p></header>
    <div className="memory-strip" tabIndex={0} aria-label="Horizontal collection of memory placeholders">
      {birthday.memories.map(([number, title, description]) => <article className="memory-frame" key={number}>
        <figure><AssetImage src={assets.memory} fallback={assets.portrait} alt="Illustrated landscape placeholder; replace with a personal memory photograph" loading="lazy" /><figcaption><span>{number} — MEMORY</span><span>GOLDEN HOUR</span></figcaption></figure>
        <h3>{title}</h3><p>{description}</p>
      </article>)}
    </div>
    <div className="road-divider" aria-hidden="true" />
  </section>;
}
