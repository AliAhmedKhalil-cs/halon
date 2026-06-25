// File: components/layout/Footer.tsx
"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { productCategories } from "@/lib/data/products";

const footerContent = {
  en: {
    tagline: "Certified fire protection products and industrial safety solutions for residential, commercial, and critical environments.",
    nav: "Navigation",
    products: "Products",
    contact: "Contact",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us" },
      { label: "Our Products", href: "/our-products" },
      { label: "Service Center", href: "/industrial-service-center" },
      { label: "Agency Request", href: "/agency-request-form" },
      { label: "Certificates", href: "/certificates" },
      { label: "Media", href: "/media" },
      { label: "Contact Us", href: "/contact-us" },
    ],
    copy: "Halon Group © 2026. Advanced Fire Protection Solutions.",
  },
  ar: {
    tagline: "منتجات حماية من الحريق معتمدة وحلول السلامة الصناعية للبيئات السكنية والتجارية والحيوية.",
    nav: "التنقل",
    products: "المنتجات",
    contact: "تواصل معنا",
    links: [
      { label: "الرئيسية", href: "/" },
      { label: "من نحن", href: "/about-us" },
      { label: "منتجاتنا", href: "/our-products" },
      { label: "مركز الخدمة", href: "/industrial-service-center" },
      { label: "طلب وكالة", href: "/agency-request-form" },
      { label: "الشهادات", href: "/certificates" },
      { label: "الميديا", href: "/media" },
      { label: "تواصل معنا", href: "/contact-us" },
    ],
    copy: "هالون جروب © 2026. حلول حماية متقدمة من الحريق.",
  },
};

export default function Footer() {
  const { lang } = useLanguage();
  const t = footerContent[lang];

  return (
    <footer className="footer-shell">
      <div className="footer-grid">
        {/* Brand column */}
        <div className="footer-brand">
          <p className="footer-logo">
            Halon<span className="footer-logo-dot">.</span>Group
          </p>
          <p className="footer-tagline">{t.tagline}</p>
          <div className="footer-certs">
            {["UL", "ISO 9001", "CE", "GMP"].map((cert) => (
              <span key={cert} className="footer-cert-tag">{cert}</span>
            ))}
          </div>
        </div>

        {/* Nav column */}
        <div>
          <h3 className="footer-col-title">{t.nav}</h3>
          <div className="footer-links">
            {t.links.slice(0, 5).map((link) => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Products column */}
        <div>
          <h3 className="footer-col-title">{t.products}</h3>
          <div className="footer-links">
            {productCategories.slice(0, 6).map((item) => (
              <Link
                key={item.slug}
                href={`/product-category/${item.slug}`}
                className="footer-link"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact column */}
        <div>
          <h3 className="footer-col-title">{t.contact}</h3>
          <div className="footer-contact-list">
            <p>info@halongroup.net</p>
            <p>+202 25194514</p>
            <p>+201558677551</p>
            <p>274 Street, Building 6, 1st Floor, Maadi, Cairo, Egypt</p>
            <p className="footer-contact-secondary">Factory: New Borg El Arab, Alexandria, Egypt</p>
            <p className="footer-contact-secondary">EU Branch: Athens, Greece</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>{t.copy}</span>
        <div className="footer-bottom-links">
          <Link href="/certificates" className="footer-link">Certificates</Link>
          <Link href="/contact-us" className="footer-link">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
