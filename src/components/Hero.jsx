import Link from './Link';
import { ArrowIcon } from './Icons';
import { Swatches } from './Products';

export default function Hero({ hero, product, profile, palette }) {
  return (
    <>
      <Link href={product.href} className="hero">
        <img src={hero.image} alt={product.name} width="1080" height="714" fetchpriority="high" />
        <span className="hero__cap">
          <Swatches colors={product.colors} palette={palette} compact />
          {product.name} <ArrowIcon size={14} />
        </span>
      </Link>
      <section className="pitch">
        <h1>
          {profile.headline} <em>{profile.headlineAccent}</em>
        </h1>
        <p>{profile.bio}</p>
      </section>
    </>
  );
}
