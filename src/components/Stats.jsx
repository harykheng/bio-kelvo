export default function Stats({ items }) {
  return (
    <section className="stats" aria-label="Statistik">
      {items.map((s) => (
        <div className="stats__item" key={s.label}>
          <div className="mono stats__value">{s.value}</div>
          <div className="stats__label">{s.label}</div>
        </div>
      ))}
    </section>
  );
}
