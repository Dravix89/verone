"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./EnvelopeSection.module.css";

export default function EnvelopeSection() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);

  return (
    <section className={styles.section}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.badge}>L’art du détail &amp; de la remise</p>
          <h2>
            Chaque Création Scellée dans son <em>Écrin Épistolaire.</em>
          </h2>
          <p>
            Inspirée de la haute papeterie française, chaque pièce Vérone est
            accompagnée d’une enveloppe en papier coton crème vergé, doublée
            d’un paysage minéral et scellée à la cire verte. Elle renferme le
            certificat d’origine signé de la main du maître artisan.
          </p>
          <button
            type="button"
            className={styles.openBtn}
            onClick={toggle}
            aria-expanded={open}
          >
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
            {open ? "Refermer l’enveloppe" : "Ouvrir le certificat"}
          </button>
        </div>

        <div className={styles.stage}>
          <div
            className={`${styles.env} ${open ? styles.open : ""}`}
            onClick={toggle}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Ouvrir ou refermer l’enveloppe"
          >
            <div className={styles.back}>
              <div className={styles.lining}>
                <Image
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                  alt=""
                  fill
                  sizes="(max-width:900px) 90vw,450px"
                />
              </div>
              <div className={styles.cream} />
            </div>

            <div className={styles.letter}>
              <div className={styles.lhead}>
                <div>
                  <strong>Certificat d’Origine</strong>
                  <small>Maison Vérone • Paris</small>
                </div>
                <code>N° VM-2026-89</code>
              </div>
              <p className={styles.quote}>
                « Nous certifions que cette pièce a été forgée en Or 18 carats
                recyclé et sertie à la main dans nos ateliers de la Place
                Vendôme. »
              </p>
              <div className={styles.lfoot}>
                <span>Poinçon de Maître : V◈M</span>
                <em>H. de Vérone</em>
              </div>
            </div>

            <svg
              className={styles.front}
              viewBox="0 0 400 280"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M0,280 L0,70 L200,190 L400,70 L400,280 Z"
                fill="#F4F1EA"
              />
              <path d="M0,280 L200,175 L400,280 Z" fill="#EAE4D7" />
            </svg>

            <svg
              className={styles.flap}
              viewBox="0 0 400 175"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M0,0 L400,0 L200,165 Q200,172 194,165 Z"
                fill="#F9F7F2"
                stroke="#DCD4C4"
                strokeWidth="1"
              />
            </svg>

            <div className={styles.oval}>
              <span>19</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <path d="M12 3 21 12 12 21 3 12Z" />
                <circle cx="12" cy="12" r="2.5" />
              </svg>
              <span>24</span>
            </div>

            <div className={styles.round}>
              <div className={styles.roundIn}>
                <small>VÉRONE</small>
                <b>V</b>
                <small>PARIS</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
