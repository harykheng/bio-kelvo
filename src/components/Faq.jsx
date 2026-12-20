import { PlusIcon } from './Icons';

export default function Faq({ items }) {
  return (
    <section className="section section--spaced faq">
      <h2>Info Kelvo</h2>
      <div className="faq__list">
        {items.map((f) => (
          <details key={f.q} className="faq__item" open={f.open}>
            <summary>
              {f.q}
              <span className="faq__icon">
                <PlusIcon />
              </span>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
