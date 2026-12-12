import Brand from "@/components/common/brand";
import Icon from "@/components/common/icon";
import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const offeredServices = [
  "Website Development",
  "Backend Development (Java)",
  "Full-Stack Web Applications",
  "API Development & Integration",
  "Deployment & Maintenance",
  "Freelance Projects",
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-content">
        <div className="footer-columns">
          <div className="footer-profile">
            <Link className="brand-link" href="/#home" aria-label="SufiDev home"><Brand footer /></Link>
            <p><strong>Mohd Sufiyan</strong><br />Java Backend Developer &amp;<br />Full-Stack Web Developer</p>
            <ul className="social-icons" aria-label="Social profile links">
              <li><a href="https://github.com/md-sufiyan10" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Icon name="github" size={18} /></a></li>
              <li><a href="https://www.linkedin.com/in/msufi0786" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Icon name="linkedin" size={18} /></a></li>
              <li aria-hidden="true"><Icon name="monitor" size={18} /></li>
              <li aria-hidden="true"><Icon name="send" size={18} /></li>
            </ul>
          </div>
          <nav className="footer-list" aria-label="Quick links">
            <h2>Quick Links</h2>
            <ul>{quickLinks.map((link) => <li key={link.label}>{link.href ? <Link href={link.href}><Icon name="arrow" size={14} />{link.label}</Link> : <span aria-disabled="true"><Icon name="arrow" size={14} />{link.label}</span>}</li>)}</ul>
          </nav>
          <div className="footer-list">
            <h2>Services</h2>
            <ul>{offeredServices.map((service) => <li key={service}><span><Icon name="arrow" size={14} />{service}</span></li>)}</ul>
          </div>
          <div className="footer-status">
            <h2>Current Status</h2>
            <p><i className="status-dot" /> <span><strong>Working at Chetu</strong><br />Java Backend Developer</span></p>
            <p><i className="status-dot status-dot-orange" /> <span><strong>Project: Dating App (US)</strong><br />Backend Development, Subscription, Payment (Stripe), Referral Benefits</span></p>
            <p><i className="status-dot" /> <span><strong>Available for Freelance Projects</strong></span></p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Mohd Sufiyan (SufiDev). All rights reserved.</p>
          <div><span aria-disabled="true">Privacy Policy</span><span aria-hidden="true">|</span><span aria-disabled="true">Terms of Service</span><span aria-hidden="true">|</span><span aria-disabled="true">Sitemap</span></div>
        </div>
      </div>
    </footer>
  );
}
