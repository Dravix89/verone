"use client";
import { useState } from "react";
import styles from "./ContactForm.module.css";
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <input required placeholder="Nom complet" aria-label="Nom" />
      <input required type="email" placeholder="Adresse email" aria-label="Email" />
      <textarea required rows={5} placeholder="Votre demande (création sur mesure, rendez-vous…)" aria-label="Message" />
      <button className="btn btn-seal" type="submit">{sent ? "Demande envoyée" : "Envoyer la demande"}</button>
    </form>
  );
}
