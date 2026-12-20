import Link from './Link';

// Hanya tampil kalau ada thumbnail sungguhan; kotak kosong tidak dijual ke pengunjung.
export default function TikTokGrid({ videos, allHref }) {
  const ready = videos.filter((v) => v.thumbnail);
  if (ready.length === 0) return null;
  return (
    <section className="section section--spaced">
      <div className="section__head">
        <h2>Terbaru di TikTok</h2>
        <Link href={allHref} className="underline">
          Lihat semua
        </Link>
      </div>
      <div className="video-grid">
        {ready.map((v) => (
          <Link key={v.label} href={v.href} className="video-grid__item">
            <img src={v.thumbnail} alt={v.label} loading="lazy" />
          </Link>
        ))}
      </div>
    </section>
  );
}
