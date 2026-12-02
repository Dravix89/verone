import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import { IMG } from "@/lib/images";
import styles from "./page.module.css";
export const metadata: Metadata = { title: "Savoir-Faire" };
const crafts = [
  {
    t: "Dessin & architecture",
    d: "Chaque pièce naît d’un plan géométrique tracé à la main, validé avant toute fonte.",
    img: IMG.gold,
  },
  {
    t: "Fonte & forge",
    d: "Or gris 750‰ et platine 950 sont fondus, forgés puis polis jusqu’au miroir.",
    img: IMG.yellow,
  },
  {
    t: "Sertissage de précision",
    d: "Les pierres sont choisies une à une et serties au dixième de millimètre.",
    img: IMG.solit,
  },
  {
    t: "Gravure & sceau privé",
    d: "Un numéro unique et votre sceau, gravés puis consignés dans le registre.",
    img: IMG.stone,
  },
];
export default function Page() {
  return (
    <>
      <PageHeader
        badge="L’atelier parisien"
        title="Le Geste"
        em="Avant La Pièce."
        text="Quatre étapes, un seul maître joaillier, aucune sous-traitance."
        img={IMG.jewel}
      />
      <section className="wrap sec">
        <div className={styles.grid}>
          {crafts.map((c) => (
            <article key={c.t} className={styles.card}>
              <Photo
                src={c.img}
                alt={c.t}
                className={styles.img}
                sizes="(max-width:700px) 92vw,45vw"
              />
              <h2>{c.t}</h2>
              <p>{c.d}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
