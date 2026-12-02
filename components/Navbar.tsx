"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Brand from "./Brand";
import styles from "./Navbar.module.css";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/histoire", label: "Notre histoire" },
  { href: "/savoir-faire", label: "Savoir-faire" },
  { href: "/valeurs", label: "Nos valeurs" },
];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`wrap ${styles.bar}`}>
        <Brand />
        <nav className={`${styles.nav} ${open ? styles.open : ""}`} aria-label="Navigation principale">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={path === l.href ? styles.active : ""} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link href="/contact" className="btn btn-seal" onClick={() => setOpen(false)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            Contact
          </Link>
        </nav>
        <button className={styles.burger} aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
