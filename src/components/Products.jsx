import Link from './Link';
import SockFigure, { sockPath } from './SockFigure';
import { ArrowIcon } from './Icons';

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export function Swatches({ colors, palette, compact = false }) {
  return (
    <span className="swatches" role="img" aria-label={`Warna: ${colors.join(', ')}`}>
      <span className="swatches__dots" aria-hidden="true">
        {colors.map((c) => (
          <span key={c} className="swatch" style={{ background: palette[c] ?? '#ccc' }} title={c} />
        ))}
      </span>
      {!compact && <span className="swatches__names" aria-hidden="true">{colors.length} warna</span>}
    </span>
  );
}

export default function Products({ products, weeklyPack, bundleNote, palette }) {
  return (
    <section className="section">
      <div className="section__head">
        <h2>Pilih modelnya</h2>
        <span className="mono muted small">SATUAN &amp; PAKET 3</span>
      </div>

      <div className="product-list">
        {products.map((p) => (
          <Link key={p.name} href={p.href} className="product">
            <div className={`product__img${p.image ? ' product__img--photo' : ''}`}>
              {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <SockFigure cut={p.cut} />}
            </div>
            <div className="product__body">
              <div className="product__name">{p.name}</div>
              <Swatches colors={p.colors} palette={palette} />
              <div className="product__cta">
                Lihat di Shopee <ArrowIcon size={14} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Link href={weeklyPack.href} className="promo">
        <div className="promo__week" aria-hidden="true">
          {DAYS.map((d) => (
            <span key={d} className="promo__day">
              <svg width="17" height="24" viewBox="0 0 84 120">
                <path d={sockPath(46)} fill="var(--navy)" />
              </svg>
              <span className="mono">{d}</span>
            </span>
          ))}
        </div>
        <span className="promo__title">{weeklyPack.title}</span>
        <span className="product__cta">
          {weeklyPack.cta} <ArrowIcon size={14} />
        </span>
      </Link>

      <Link href={bundleNote.href} className="bundle">
        <span className="bundle__title">{bundleNote.title}</span>
        <span className="bundle__text">
          {bundleNote.text} <span className="bundle__hl">{bundleNote.highlight}</span>
        </span>
        <ArrowIcon size={20} />
      </Link>
    </section>
  );
}
