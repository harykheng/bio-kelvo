import Header from './components/Header';
import MainLinks from './components/MainLinks';
import Products from './components/Products';
import TikTokGrid from './components/TikTokGrid';
import Faq from './components/Faq';
import * as data from './data';

export default function App() {
  return (
    <div className="page">
      <Header profile={data.profile} stats={data.stats} />
      <MainLinks links={data.links} />
      <Products
        products={data.products}
        weeklyPack={data.weeklyPack}
        bundleNote={data.bundleNote}
        palette={data.colorSwatches}
      />
      <TikTokGrid videos={data.tiktokVideos} allHref={data.links.tiktokAll} />
      <Faq items={data.faqs} />
      <footer className="mono footer">{data.footerText}</footer>
    </div>
  );
}
