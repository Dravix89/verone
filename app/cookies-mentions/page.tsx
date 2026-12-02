import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = { title: "Cookies, mentions légales & poinçons" };

export default function Page() {
  return (
    <LegalLayout
      kicker="Cadre légal"
      title="Cookies, mentions légales & poinçons"
      intro="Informations sur l’éditeur du site, l’usage des cookies et les poinçons garantissant la qualité de nos métaux."
      sections={[
        { id: "cookies", title: "1. Gestion des cookies", body: ["Le site utilise des cookies strictement nécessaires à son fonctionnement. Les cookies de mesure d’audience ne sont déposés qu’avec votre accord.", "Vous pouvez modifier vos choix à tout moment depuis les paramètres de votre navigateur."] },
        { id: "editeur", title: "2. Éditeur du site", body: ["Maison Vérone Paris, 18 Place Vendôme, 75001 Paris, France.", "Contact : contact@maison-verone.fr, du lundi au samedi de 10h30 à 19h00."] },
        { id: "poincons", title: "3. Poinçons et titres", body: ["Nos ouvrages en or portent le poinçon de titre 750‰ et le poinçon de maître de la Maison. Nos ouvrages en platine portent le titre 950‰.", "Ces poinçons, apposés conformément à la réglementation française, attestent la teneur en métal précieux de chaque pièce."] },
        { id: "propriete", title: "4. Propriété intellectuelle", body: ["Les créations, dessins, textes et visuels de la Maison sont protégés. Toute reproduction sans autorisation écrite est interdite."] },
      ]}
    />
  );
}
