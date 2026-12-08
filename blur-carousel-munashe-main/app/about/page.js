import SiteHeader from "../../components/SiteHeader";
import Link from "next/link";

export default function AboutPage() {
 return <div className="page"><SiteHeader light/><main className="page-main">
  <p className="page-kicker">Behind the frame</p><h1 className="page-title">Looking for<br/><em>what feels real.</em></h1>
  <p className="about-copy">Thekiso Mokhele is a photographer and image-maker interested in the spaces between the obvious — a gesture, a texture, a look held just a second longer. His practice moves through portraiture, fashion, culture, and visual storytelling with a focus on feeling before formula.</p>
  <p className="page-intro" style={{marginTop:40}}>This concept site introduces a creative direction and portfolio structure. The biography, selected projects, credits, and final brand language should be refined together with Thekiso during discovery.</p>
  <div className="contact-panel"><p className="page-kicker">Collaborations · commissions · creative direction</p><Link href="/contact">Let’s talk about the work ↗</Link></div>
 </main><footer className="page-footer"><span>Thekiso Mokhele</span><span>Photographer & image-maker</span><span>© 2026</span></footer></div>;
}
