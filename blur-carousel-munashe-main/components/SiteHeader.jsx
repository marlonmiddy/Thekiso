import Link from "next/link";

export default function SiteHeader({ light = false }) {
  return (
    <header className={`site-header ${light ? "site-header-light" : ""}`}>
      <Link href="/" className="brand-lockup" aria-label="Thekiso Mokhele home">
        <span className="brand-symbol">TM</span>
        <span className="brand-name">THEKISO MOKHELE</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/work/portraits">Work</Link>
        <Link href="/about">About</Link>
        <Link className="contact-link" href="/contact">Contact <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}
