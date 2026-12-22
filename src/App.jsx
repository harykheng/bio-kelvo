import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import TikTokGrid from './components/TikTokGrid';
import Faq from './components/Faq';
import Dock from './components/Dock';
import * as data from './data';

export default function App() {
  return (
    <div className="page">
      <Header profile={data.profile} links={data.links} />
      <main>
        <Hero
          hero={data.hero}
          product={data.products[data.hero.productIndex]}
          profile={data.profile}
          palette={data.colorSwatches}
        />
        <Products
          products={data.products}
          weeklyPack={data.weeklyPack}
          bundleNote={data.bundleNote}
          palette={data.colorSwatches}
        />
        <TikTokGrid videos={data.tiktokVideos} allHref={data.links.tiktokAll} />
        <Faq items={data.faqs} />
      </main>
      <footer className="mono footer">{data.footerText}</footer>
      <Dock links={data.links} />
    </div>
  );
}
