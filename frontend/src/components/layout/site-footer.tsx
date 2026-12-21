import Link from "next/link";
import { Logo } from "@/components/ui/site-elements";

export default function SiteFooter() {
 return (
<footer className="site-footer" id="contact">
        <div className="footer-main section-container">
          <div className="footer-brand"><Link href="/" aria-label="Focus Health Technology home"><Logo footer asChild /></Link><p>Personalised physiotherapy and<br />rehabilitation.</p></div>
          <div className="footer-column footer-explore"><h3>Explore</h3><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/equipment">Equipment</Link><Link href="/contact">Contact</Link></div>
          <div className="footer-contact"><h3>Contact Focus Health</h3><p><strong>Email</strong><span>focushealthtehnology@gmail.com</span></p><p><strong>Phone</strong><span>(234)708-701-3213</span></p><p><strong>Clinic</strong><span>No 9, Adeyiga Odunkan Street Oworo Lagos Nigeria</span></p></div>
          {/* <div className="footer-column footer-social"><h3>Social links</h3><Link href="/contact">[Instagram link] ↗</Link><Link href="/contact">[LinkedIn link] ↗</Link></div> */}
        </div>
        <div className="footer-bottom section-container"><span>© Focus Health Technology</span><Link href="/contact">Privacy policy</Link></div>
      </footer>
 );
}
