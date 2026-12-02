"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Brand from "./Brand";
import styles from "./Footer.module.css";

const Mail = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinejoin="round"
  >
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const social = [
  {
    n: "Instagram",
    d: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="17" cy="7" r=".6" />
      </>
    ),
  },
  {
    n: "LinkedIn",
    d: (
      <g strokeWidth="2.4">
        <path d="M5.5 9.5v9.5M5.5 5v.1M10 19V9.5M10 13.5c0-2.4 1.6-4 3.6-4s3.4 1.4 3.4 4V19" />
      </g>
    ),
  },
  {
    n: "Pinterest",
    d: (
      <g strokeWidth="2">
        <path d="M7.2 14C5.6 10 7.6 4.8 12.2 4.8c3.5 0 5.4 2.4 5.4 5.2 0 3.3-2 5.6-4.6 5.6-1.3 0-2.2-.6-2.7-1.5" />
        <path d="M10.6 14.2L8.8 21" />
      </g>
    ),
  },
];

export default function Footer() {
  const [done, setDone] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <section className={styles.news}>
          <div>
            <p className={styles.kicker}>
              <Mail /> La lettre de la Maison
            </p>
            <h2>Invitations privées &amp; éditions numérotées</h2>
            <p>
              Recevez en avant-première nos nouvelles créations et les
              invitations à nos présentations privées.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <input
              type="email"
              required
              placeholder="Votre adresse email…"
              aria-label="Adresse email"
            />
            <button className="btn btn-seal" type="submit">
              {done ? "Merci" : "S’inscrire"}
            </button>
          </form>
        </section>
        <div className={styles.grid}>
          <div>
            <Brand light />
            <p className={styles.about}>
              Maison de haute joaillerie fondée en 1924. L’alliance du platine,
              de l’or éthique et d’une architecture intemporelle.
            </p>
            <div className={styles.social}>
              {social.map((s) => (
                <a key={s.n} href="#" aria-label={s.n}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    {s.d}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3>La Maison</h3>
            <Link href="/">Accueil</Link>
            <Link href="/histoire">Notre histoire</Link>
            <Link href="/savoir-faire">Savoir-faire &amp; atelier</Link>
            <Link href="/valeurs">Nos valeurs &amp; éthique</Link>
            <Link href="/contact">Contact &amp; salon privé</Link>
          </div>
          <div>
            <h3>Mentions &amp; cadre légal</h3>
            <Link href="/conditions-confidentialite">
              Termes, conditions &amp; confidentialité
            </Link>
            <Link href="/cookies-mentions">
              Cookies, mentions légales &amp; poinçons
            </Link>
          </div>
          <div>
            <h3>Paris</h3>
            <address>
              18 Place Vendôme
              <br />
              75001 Paris
              <br />
              France
            </address>
            <p className={styles.hours}>Lun – Sam : 10h30 – 19h00</p>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© 2026 Maison Vérone Paris. Tous Droits Réservés.</span>
          <span>Or 750‰ · Platine 950‰ · Fabrication française</span>
        </div>
      </div>
      <button
        className={`${styles.top} ${showTop ? styles.topVisible : ""}`}
        aria-label="Retour en haut"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
}
