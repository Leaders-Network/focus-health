import Link from "next/link";
import { Arrow, Logo, Sparkle } from "@/components/ui/site-elements";

type SiteHeaderProps = {
  homePage?: boolean;
  activePage?: "about" | "services" | "equipment" | "contact";
  className?: string;
};

export default function SiteHeader({ homePage = false, activePage, className = "" }: SiteHeaderProps) {

  return (
    <header className={`site-header ${className}`.trim()}>
      <Link href={homePage ? "#home" : "/"} aria-label="Focus Health Technology home"><Logo asChild /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link className={homePage ? "active" : ""} href="/">Home</Link>
        <Link className={activePage === "about" ? "active" : ""} aria-current={activePage === "about" ? "page" : undefined} href="/about">About</Link>
        <Link className={activePage === "services" ? "active" : ""} aria-current={activePage === "services" ? "page" : undefined} href="/services">Services</Link>
        <Link className={activePage === "equipment" ? "active" : ""} aria-current={activePage === "equipment" ? "page" : undefined} href="/equipment">Equipment</Link>
        <Link className={activePage === "contact" ? "active" : ""} aria-current={activePage === "contact" ? "page" : undefined} href="/contact">Contact</Link>
      </nav>
      <Link className="button button-assistant header-assistant" href="/assistant"><Sparkle /> <span>AI Assistant</span></Link>
      <Link className="button button-mint header-book" href="/appointment">Book an Appointment <Arrow /></Link>
      <details className="mobile-menu">
        <summary aria-label="Open navigation menu"><span /><span /><span /></summary>
        <nav aria-label="Mobile navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/equipment">Equipment</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/assistant">AI Assistant</Link>
          <Link href="/appointment">Book an Appointment</Link>
        </nav>
      </details>
    </header>
  );
}
