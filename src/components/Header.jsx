import Link from './Link';
import { SockL, TikTokIcon, WhatsAppIcon, InstagramIcon } from './Icons';

export function Wordmark({ label }) {
  return (
    <span className="logo" role="img" aria-label={label}>
      <span>ke</span>
      <SockL width={16} height={22} />
      <span>vo</span>
    </span>
  );
}

export default function Header({ profile, links }) {
  return (
    <header className="top">
      <Wordmark label={profile.name} />
      <nav className="top__links" aria-label="Kontak & sosial">
        {links.instagram && (
          <Link href={links.instagram} className="icon-btn" aria-label="Instagram">
            <InstagramIcon />
          </Link>
        )}
        <Link href={links.tiktok} className="icon-btn" aria-label="TikTok">
          <TikTokIcon />
        </Link>
        <Link href={links.whatsapp} className="icon-btn" aria-label="Tanya stok via WhatsApp">
          <WhatsAppIcon />
        </Link>
      </nav>
    </header>
  );
}
