import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import { CATEGORIES } from "../../lib/thekiso";

export default function WorkPage() {
  return <div className="page"><SiteHeader light/><main className="page-main">
    <p className="page-kicker">Selected work · 2024—2026</p>
    <h1 className="page-title">A practice of<br/><em>looking closer.</em></h1>
    <p className="page-intro">Photography and image-making across people, style, culture, and visual storytelling. Choose a collection to enter.</p>
    <div className="category-grid">{CATEGORIES.map((c,i)=><Link className="work-tile" href={`/work/${c.slug}`} key={c.slug}><img src={c.images[0]} alt={`${c.name} collection`} /><div className="tile-caption"><span>{c.name}</span><small>{c.index} / 05 ↗</small></div></Link>)}</div>
  </main><footer className="page-footer"><span>Thekiso Mokhele</span><span>Photography & image-making</span><span>© 2026</span></footer></div>;
}
