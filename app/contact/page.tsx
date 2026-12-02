import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { IMG } from "@/lib/images";
import styles from "./page.module.css";
export const metadata: Metadata = { title: "Contact" };
export default function Page() {
  return (
    <>
      <PageHeader
        badge="Salon privé"
        title="Rencontrons-Nous"
        em="Place Vendôme."
        text="Création, entretien, gravure : contactez-nous pour un rendez-vous."
        img={IMG.ring}
      />
      <section className={`wrap sec ${styles.split}`}>
        <aside className={styles.info}>
          <h2>La Maison</h2>
          <p>
            18 Place Vendôme
            <br />
            75001 Paris, France
          </p>
          <p>Lun – Sam : 10h30 – 19h00</p>
          <p>contact@maison-verone.fr</p>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
