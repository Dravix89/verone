import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import { IMG } from "@/lib/images";
import styles from "./page.module.css";
export const metadata: Metadata = { title: "Notre Histoire" };
const steps = [
  {
    y: "1924",
    t: "L’adresse Place Vendôme",
    d: "Auguste Vérone ouvre son atelier au numéro 18 et dessine les premières chevalières géométriques.",
    img: IMG.gold,
  },
  {
    y: "1958",
    t: "Le platine devient signature",
    d: "La Maison adopte le platine 950 pour ses pièces de transmission, plus rares et plus durables.",
    img: IMG.bands,
  },
  {
    y: "1989",
    t: "Le registre des sceaux",
    d: "Chaque client reçoit un numéro unique et un sceau privé, consignés dans le livre de la Maison.",
    img: IMG.stone,
  },
  {
    y: "2024",
    t: "Un siècle d’architecture",
    d: "Cent ans après, la Maison reste fidèle à un geste : tracer, tailler, signer à la main.",
    img: IMG.solit,
  },
];
export default function Page() {
  return (
    <>
      <PageHeader
        badge="Depuis 1924"
        title="Une Maison"
        em="Bâtie Comme Un Édifice."
        text="Trois générations de maîtres joailliers, une seule adresse et une exigence."
        img={IMG.bench}
      />
      <section className="wrap sec">
        <div className={styles.line}>
          {steps.map((s, i) => (
            <article
              key={s.y}
              className={`${styles.step} ${i % 2 ? styles.rev : ""}`}
            >
              <Photo src={s.img} alt={s.t} className={styles.img} />
              <div>
                <span className={styles.year}>{s.y}</span>
                <h2>{s.t}</h2>
                <p>{s.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
