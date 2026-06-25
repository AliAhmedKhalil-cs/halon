// File: components/layout/Header.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const navContent = {
  en: {
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us" },
      { label: "Our Products", href: "/our-products" },
      { label: "Service Center", href: "/industrial-service-center" },
      { label: "Media", href: "/media" },
      { label: "Certificates", href: "/certificates" },
      { label: "Contact", href: "/contact-us" },
    ],
    cta: "Request Quote",
    agencyLink: { label: "Agency Request", href: "/agency-request-form" },
  },
  ar: {
    links: [
      { label: "الرئيسية", href: "/" },
      { label: "من نحن", href: "/about-us" },
      { label: "منتجاتنا", href: "/our-products" },
      { label: "مركز الخدمة", href: "/industrial-service-center" },
      { label: "الميديا", href: "/media" },
      { label: "الشهادات", href: "/certificates" },
      { label: "تواصل معنا", href: "/contact-us" },
    ],
    cta: "طلب عرض سعر",
    agencyLink: { label: "طلب وكالة", href: "/agency-request-form" },
  },
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const { lang } = useLanguage();
  const t = navContent[lang];

  return (
    <header className="header-shell">
      <div className="header-inner">
        {/* Logo */}
        <Link href="/" className="header-logo">
          Halon<span className="header-logo-dot">.</span>Group
        </Link>

        {/* Desktop nav */}
        <nav className="header-nav">
          {t.links.slice(0, 6).map((link) => (
            <Link key={link.href} href={link.href} className="header-nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link href="/contact-us" className="header-cta">
          {t.cta}
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="header-hamburger"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={cn("header-drawer", open && "header-drawer--open")}>
        <div className="header-drawer-top">
          <span className="header-logo">
            Halon<span className="header-logo-dot">.</span>Group
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="header-hamburger"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="header-drawer-nav">
          {t.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="header-drawer-link"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={t.agencyLink.href}
            onClick={() => setOpen(false)}
            className="header-drawer-link"
          >
            {t.agencyLink.label}
          </Link>
        </nav>

        <Link
          href="/contact-us"
          onClick={() => setOpen(false)}
          className="header-drawer-cta"
        >
          {t.cta}
        </Link>
      </div>
    </header>
  );
}
