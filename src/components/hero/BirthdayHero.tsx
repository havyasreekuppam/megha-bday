import { ArrowDown } from 'lucide-react';
import { birthday } from '../../config/birthday';
import { CarReveal } from './CarReveal';

export function BirthdayHero() {
  return <section className="birthday-hero" id="reveal" aria-labelledby="hero-name">
    <div className="hero-topline"><span>MEGHAA <i>—</i> CHAPTER 25</span><span>VOL. 07 / 12.2026</span></div>
    <CarReveal />
    <div className="hero-title">
      <p className="eyebrow">THE 25TH EDITION</p>
      <p className="hero-happy">Happy 25th<br /><em>Birthday</em></p>
      <h1 id="hero-name">{birthday.name}</h1>
      <div className="hero-meta"><span>{birthday.date.toUpperCase()}</span><span>25 YEARS OF BEING ONE OF A KIND.</span></div>
    </div>
    <a className="scroll-cue" href="#magazine"><ArrowDown size={15} /> SCROLL TO DISCOVER YOUR STORY</a>
  </section>;
}
