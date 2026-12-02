import Link from "next/link";
import Photo from "@/components/Photo";
import { IMG } from "@/lib/images";
import EnvelopeSection from "@/components/EnvelopeSection";
import styles from "./page.module.css";

const collections = [
  { src: IMG.solit, t: "Allure", s: styles.c1 },
  { src: IMG.neck, t: "Sillage", s: styles.c2 },
  { src: IMG.gold, t: "Chevalière Souveraine", s: styles.c3 },
  { src: IMG.wed, t: "Alliance Vendôme", s: styles.c4 },
  { src: IMG.stone, t: "Pierre de caractère", s: styles.c5 },
  { src: IMG.yellow, t: "Monolithe", s: styles.c6 },
];

export default function Home() {
  return (
    <>
      <section className={`wrap ${styles.hero}`}>
        <div>
          <h1>
            L’Architecture Du <em>Précieux</em>, Intemporelle.
          </h1>
          <p className={styles.lead}>
            Depuis 1924, la Maison Vérone forge des pièces de haute joaillerie
            pour homme où la rigueur géométrique rencontre la noblesse brute de
            l’or gris, du platine et des pierres de caractère.
          </p>
          <div className={styles.cta}>
            <Link href="/savoir-faire" className="btn btn-seal">
              Explorer les pièces
            </Link>
            <Link href="/histoire" className="btn btn-ghost">
              L’atelier parisien
            </Link>
          </div>
          <dl className={styles.stats}>
            <div>
              <dt>Or 750‰</dt>
              <dd>Certifié RJC &amp; éthique</dd>
            </div>
            <div>
              <dt>100%</dt>
              <dd>Façonné à la main</dd>
            </div>
            <div>
              <dt>N° unique</dt>
              <dd>Gravure &amp; sceau privé</dd>
            </div>
          </dl>
        </div>
        <div className={styles.collage}>
          <Photo
            src={IMG.ring}
            alt="Solitaire"
            caption="Allure"
            className={styles.circle}
            sizes="25vw"
            priority
          />
          <Photo
            src={IMG.ear}
            alt="Pendant"
            className={styles.arch}
            sizes="25vw"
          />
          <Photo
            src={IMG.stone}
            alt="Chevalière"
            className={styles.qL}
            sizes="25vw"
          />
          <Photo
            src={IMG.bands}
            alt="Alliances"
            caption="Platine 950"
            className={styles.qR}
            sizes="25vw"
          />
        </div>
      </section>

      <section className="band">
        <div className={`wrap ${styles.marquee}`}>
          <span>Or gris 750‰</span>
          <span>Platine 950</span>
          <span>Diamants certifiés</span>
          <span>Sceau privé</span>
          <span>Atelier Place Vendôme</span>
        </div>
      </section>

      <section className={`wrap sec`}>
        <p className="eyebrow">Les collections</p>
        <h2 className="title">Six pièces, une signature</h2>
        <div className={styles.grid}>
          {collections.map((c) => (
            <Photo
              key={c.t}
              src={c.src}
              alt={c.t}
              caption={c.t}
              className={c.s}
              sizes="(max-width:700px) 92vw,30vw"
            />
          ))}
        </div>
      </section>

      <section className={styles.story}>
        <div className={`wrap ${styles.split}`}>
          <Photo src={IMG.bench} alt="Atelier" className={styles.storyImg} />
          <div>
            <p className="eyebrow">Notre histoire</p>
            <h2 className="title">Un siècle de rigueur, une seule adresse</h2>
            <p>
              Fondée en 1924 au 18 Place Vendôme, la Maison dessine la
              joaillerie comme on trace un édifice : lignes franches,
              proportions justes, matière intemporelle.
            </p>
            <Link
              href="/histoire"
              className="btn btn-seal"
              style={{ marginTop: "1.8rem" }}
            >
              Découvrir la Maison
            </Link>
          </div>
        </div>
      </section>

      <EnvelopeSection />

      <section className="band">
        <div className={`wrap ${styles.numbers}`}>
          <div>
            <strong>1924</strong>
            <span>Année de fondation</span>
          </div>
          <div>
            <strong>200</strong>
            <span>Pièces par an, pas une de plus</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Générations de maîtres joailliers</span>
          </div>
        </div>
      </section>

      <section className={`wrap sec ${styles.final}`}>
        <h2 className="title">Un salon privé, sur rendez-vous</h2>
        <p>
          Rencontrez nos joailliers au 18 Place Vendôme pour une création sur
          mesure.
        </p>
        <Link href="/contact" className="btn btn-seal">
          Prendre rendez-vous
        </Link>
      </section>
    </>
  );
}
