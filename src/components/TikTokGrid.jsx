import Link from './Link';
import Placeholder from './Placeholder';

export default function TikTokGrid({ videos, allHref }) {
  return (
    <section className="section section--spaced">
      <div className="section__head">
        <h2>Terbaru di TikTok</h2>
        <Link href={allHref} className="underline">
          Lihat semua
        </Link>
      </div>
      <div className="video-grid">
        {videos.map((v) => (
          <Link key={v.label} href={v.href} className="video-grid__item" aria-label={v.label}>
            <Placeholder src={v.thumbnail} label={v.label} className="video-grid__slot" />
          </Link>
        ))}
      </div>
    </section>
  );
}
