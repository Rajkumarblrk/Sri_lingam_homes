"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/joint-venture", label: "Joint Venture" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const openEnquiry = () => document.getElementById("enquiry-modal")?.showModal();

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>

      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">EST. 1999 {"\u00a0"}/{"\u00a0"} CHENNAI, TAMIL NADU</div>
          <div className="topbar-right">
            <a href="mailto:srilingamhomes@gmail.com">srilingamhomes@gmail.com</a>
            <a href="tel:+919841133340">CALL +91 98411 33340</a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container navrow">
          <Link aria-label="Sri Lingam Homes homepage" className="brand" href="/">
            <img
              alt="Sri Lingam Homes Pvt. Ltd. — Building Dreams Since 1999"
              src="/assets/img/sri-lingam-homes-original-logo.png"
            />
          </Link>

          <nav aria-label="Primary navigation" className={menuOpen ? "nav open" : "nav"} id="main-navigation">
            {navLinks.map((link) => (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                className={pathname === link.href ? "active" : undefined}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button className="nav-action" type="button" onClick={openEnquiry}>
            ENQUIRE NOW {"\u00a0"}↗
          </button>
          <button
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </header>
    </>
  );
}