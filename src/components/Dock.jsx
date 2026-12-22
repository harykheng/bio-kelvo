import Link from './Link';
import { BagIcon } from './Icons';

// Tombol belanja yang menempel di bawah layar.
export default function Dock({ links }) {
  return (
    <nav className="dock" aria-label="Belanja">
      <div className="dock__in">
        <Link href={links.shopee} className="dock__btn dock__btn--shopee">
          <BagIcon /> Belanja di Shopee
        </Link>
        <Link href={links.tiktokShop} className="dock__btn dock__btn--tiktok">
          <BagIcon /> TikTok Shop
        </Link>
      </div>
    </nav>
  );
}
