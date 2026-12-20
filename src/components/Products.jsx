import Link from './Link';
import Placeholder from './Placeholder';

export default function Products({ products, weeklyPack, bundleNote }) {
  return (
    <section className="section">
      <div className="section__head">
        <h2>Pilih modelnya</h2>
        <span className="mono muted small">SATUAN &amp; PAKET 3</span>
      </div>

      {products.map((p) => (
        <Link key={p.name} href={p.href} className="product">
          <Placeholder src={p.image} label={p.imageLabel} className="product__img" />
          <div className="product__body">
            <div className="product__name">{p.name}</div>
            <div className="mono muted small">{p.colors.join(' · ')}</div>
            <div className="underline">Lihat di Shopee</div>
          </div>
        </Link>
      ))}

      <Link href={weeklyPack.href} className="promo">
        <span className="mono promo__badge">{weeklyPack.badge}</span>
        <span className="promo__title">{weeklyPack.title}</span>
        <span className="underline">{weeklyPack.cta}</span>
      </Link>

      <div className="bundle">
        <div className="bundle__title">{bundleNote.title}</div>
        <div className="bundle__text">
          {bundleNote.text} <span className="bundle__hl">{bundleNote.highlight}</span>
        </div>
      </div>
    </section>
  );
}
