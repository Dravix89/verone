import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import { IMG } from "@/lib/images";
import styles from "./page.module.css";
export const metadata: Metadata = { title: "Nos Valeurs" };
const values = [
  {
    t: "Or éthique",
    d: "Or 750‰ certifié RJC, traçable de la mine à l’atelier.",
    img: IMG.yellow,
  },
  {
    t: "Platine 950",
    d: "Le métal des pièces de transmission, pensé pour des générations.",
    img: IMG.bands,
  },
  {
    t: "Fait main à Paris",
    d: "Moins de deux cents pièces par an, signées par un seul maître.",
    img: IMG.neck,
  },
];
export default function Page() {
  return (
    <>
      <div className={styles.top}>
        <PageHeader
          badge="Éthique & transmission"
          title="Des Valeurs"
          em="Gravées Dans Le Métal."
          text="Chaque matière est tracée, chaque pièce est conçue pour être transmise."
          img={IMG.neck}
        />
      </div>
      <section className="band">
        <div className={`wrap ${styles.grid}`}>
          {values.map((v) => (
            <article key={v.t} className={styles.card}>
              <Photo
                src={v.img}
                alt={v.t}
                className={styles.img}
                sizes="(max-width:700px) 92vw,30vw"
              />
              <h3>{v.t}</h3>
              <p>{v.d}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
