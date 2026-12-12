"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Brand from "@/components/common/brand";
import Icon from "@/components/common/icon";

const links = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

function NavigationLinks({ onNavigate, pathname }) {
  return links.map((link) =>
    link.href ? (
      <Link
        className="nav-link"
        href={link.href}
        scroll={["Projects", "Services"].includes(link.label) ? true : undefined}
        key={link.label}
        aria-current={((link.label === "Home" && pathname === "/") || (link.label === "About" && pathname === "/about") || (link.label === "Experience" && pathname === "/experience") || (link.label === "Projects" && pathname === "/projects") || (link.label === "Services" && pathname === "/services") || (link.label === "Blog" && pathname === "/blog") || (link.label === "Contact" && pathname === "/contact")) ? "page" : undefined}
        onClick={(event) => {
          onNavigate?.();
          if (link.label === "About" && pathname === "/about" && !window.location.hash) {
            event.preventDefault();
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }
          if (link.label === "Experience" && pathname === "/experience" && !window.location.hash) {
            event.preventDefault();
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }
          if (link.label === "Projects" && pathname === "/projects" && !window.location.hash) {
            event.preventDefault();
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }
          if (link.label === "Services" && pathname === "/services" && !window.location.hash) {
            event.preventDefault();
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }
          if (link.label === "Blog" && pathname === "/blog" && !window.location.hash) {
            event.preventDefault();
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }
          if (link.label === "Contact" && pathname === "/contact" && !window.location.hash) {
            event.preventDefault();
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }
        }}
      >
        {link.label}
      </Link>
    ) : (
      <span
        className="nav-link nav-link-disabled"
        key={link.label}
        aria-disabled="true"
        title={`${link.label} page is not part of this release`}
      >
        {link.label}
      </span>
    ),
  );
}

export default function SiteHeader({ compactAtTablet = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${compactAtTablet ? " site-header-blog" : ""}`}>
      <div className="site-container header-inner">
        <Link className="brand-link" href="/#home" aria-label="SufiDev home" onClick={closeMenu}>
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavigationLinks pathname={pathname} />
        </nav>
        <Link className="button button-primary header-cta" href="/contact#contact-form">
          <Icon name="send" size={17} />
          <span>Let&apos;s Talk</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={23} />
        </button>
      </div>
      <nav
        className={`mobile-nav${menuOpen ? " mobile-nav-open" : ""}`}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <NavigationLinks onNavigate={closeMenu} pathname={pathname} />
        <Link className="button button-primary" href="/contact#contact-form" onClick={closeMenu}>
          <Icon name="send" size={17} />
          Let&apos;s Talk
        </Link>
      </nav>
    </header>
  );
}
