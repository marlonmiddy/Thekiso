import Carousel from "../components/Carousel";
import SiteHeader from "../components/SiteHeader";
import HeroStatement from "../components/HeroStatement";

export default function Page() {
  return (
    <main className="home-experience">
      <Carousel />
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[5] h-40 bg-gradient-to-b from-black/65 to-transparent pointer-events-none" />
      <div aria-hidden="true" className="fixed inset-x-0 bottom-0 z-[5] h-[48%] bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />
      <SiteHeader />
      <HeroStatement />
      <a className="home-index" href="/work/portraits">Explore the portfolio <span>↗</span></a>
    </main>
  );
}
