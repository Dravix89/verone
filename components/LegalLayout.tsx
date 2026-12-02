import styles from "./LegalLayout.module.css";

export type LegalSection = { id: string; title: string; body: string[] };

export default function LegalLayout({ kicker, title, intro, sections }: { kicker: string; title: string; intro: string; sections: LegalSection[] }) {
  return (
    <div className={`wrap ${styles.page}`}>
      <header className={styles.head}>
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </header>
      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="Sommaire">
          {sections.map((s) => (<a key={s.id} href={`#${s.id}`}>{s.title}</a>))}
        </nav>
        <div className={styles.content}>
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.title}</h2>
              {s.body.map((p, i) => (<p key={i}>{p}</p>))}
            </section>
          ))}
          <p className={styles.upd}>Dernière mise à jour : 30 novembre 2026</p>
        </div>
      </div>
    </div>
  );
}
