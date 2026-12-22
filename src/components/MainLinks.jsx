import Link from './Link';
import { BagIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons';

export default function MainLinks({ links }) {
  return (
    <nav className="main-links" aria-label="Link utama">
      <Link href={links.shopee} className="btn btn--primary">
        <BagIcon /> Belanja di Shopee
      </Link>
      <Link href={links.tiktokShop} className="btn btn--dark">
        <BagIcon /> Belanja di TikTok Shop
      </Link>
      <div className="main-links__row">
        {links.instagram && (
          <Link href={links.instagram} className="btn btn--outline">
            <InstagramIcon /> Instagram
          </Link>
        )}
        <Link href={links.tiktok} className="btn btn--outline">
          <TikTokIcon /> TikTok
        </Link>
      </div>
      <Link href={links.whatsapp} className="btn btn--outline">
        <WhatsAppIcon /> Tanya stok via WhatsApp
      </Link>
    </nav>
  );
}
