import { useEffect, useRef } from 'react';
import { birthday } from '../../config/birthday';

export function PersonalWishes() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!section.current || typeof IntersectionObserver === 'undefined') return;
    const rows = section.current.querySelectorAll<HTMLElement>('.wish-row');
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.removeAttribute('data-wish-pending');
        observer.unobserve(target);
      }
    }, { threshold: 0.1 });
    for (const row of rows) {
      row.setAttribute('data-wish-pending', '');
      observer.observe(row);
    }
    return () => {
      observer.disconnect();
      for (const row of rows) row.removeAttribute('data-wish-pending');
    };
  }, []);

  return <section ref={section} className="wishes-section" aria-labelledby="wishes-heading">
    <header className="section-heading wishes-heading">
      <p className="eyebrow">NOTES FROM YOUR PEOPLE</p>
      <h2 id="wishes-heading">Some words are<br /><em>worth keeping.</em></h2>
    </header>
    {birthday.wishes.map((wish, index) => <article className={`wish-row${index % 2 ? ' wish-reverse' : ''}`} key={wish.title}>
      <figure className="wish-photo"><img {...wish.photo} loading="lazy" /></figure>
      <div className="wish-copy">
        <p className="eyebrow">{wish.label}</p>
        <h3>{wish.title}</h3>
        <blockquote>{wish.message.map((paragraph, index) => <p key={paragraph}>
          {index === 0 && '“'}{paragraph}{index === wish.message.length - 1 && '”'}
        </p>)}</blockquote>
        <p className="signature">{wish.signature}</p>
        <span className="gold-rule" />
      </div>
    </article>)}
  </section>;
}
