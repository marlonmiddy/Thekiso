import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import { CATEGORIES, categoryBySlug } from "../../../lib/thekiso";
import { notFound } from "next/navigation";

export function generateStaticParams() { return CATEGORIES.map((category) => ({ category: category.slug })); }

export async function generateMetadata({ params }) {
  const { category: slug } = await params;
  const category = categoryBySlug(slug);
  return category ? { title: `${category.name} — Thekiso Mokhele`, description: category.intro } : {};
}

export default async function CategoryPage({ params }) {
  const { category: slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();
  return <div className="page"><SiteHeader light/><main className="page-main">
    <Link href="/work" className="back-link">← All collections</Link>
    <p className="page-kicker">Collection {category.index} / 05</p>
    <h1 className="page-title">{category.name}<br/><em>in frames.</em></h1>
    <p className="page-intro">{category.intro}</p>
    <div className="category-page-grid">{category.images.map((src,i)=><img src={src} alt={`${category.name} portfolio image ${i+1}`} key={src}/>)}</div>
    <div className="contact-panel"><p className="page-kicker">Have a project in mind?</p><h2 className="about-copy">Let’s make something that stays with people.</h2><Link href="/contact">Start a conversation ↗</Link></div>
  </main><footer className="page-footer"><span>Thekiso Mokhele</span><span>{category.name}</span><span>© 2026</span></footer></div>;
}
