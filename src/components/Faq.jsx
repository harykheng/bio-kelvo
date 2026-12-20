export default function Faq({ items }) {
  return (
    <section className="section section--spaced faq">
      <h2>Info Kelvo</h2>
      {items.map((f) => (
        <details key={f.q} className="faq__item" open={f.open}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}
