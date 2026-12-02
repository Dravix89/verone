import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = { title: "Conditions générales & confidentialité" };

export default function Page() {
  return (
    <LegalLayout
      kicker="Cadre légal"
      title="Conditions générales & politique de confidentialité"
      intro="Les règles qui encadrent vos achats et la protection de vos données personnelles auprès de la Maison Vérone."
      sections={[
        { id: "objet", title: "1. Objet et commandes", body: ["Les présentes conditions régissent toute vente de pièces de haute joaillerie par la Maison Vérone, 18 Place Vendôme, 75001 Paris.", "Chaque commande est confirmée par écrit. Les pièces sur mesure font l’objet d’un devis signé et d’un acompte."] },
        { id: "prix", title: "2. Prix, paiement et livraison", body: ["Les prix sont indiqués en euros, toutes taxes comprises. Le paiement s’effectue par virement ou carte bancaire.", "Les livraisons sont assurées et remises contre signature, en main propre ou en boutique."] },
        { id: "retractation", title: "3. Retrait et garantie", body: ["Les pièces gravées ou réalisées sur mesure ne sont ni reprises ni échangées. Les autres pièces peuvent être retournées sous 14 jours dans leur écrin d’origine.", "Toute pièce bénéficie d’une garantie de deux ans contre les défauts de fabrication, et d’un entretien offert à vie."] },
        { id: "donnees", title: "4. Données personnelles", body: ["La Maison Vérone collecte uniquement les données nécessaires à vos commandes, à la relation client et à l’envoi de sa lettre, avec votre consentement.", "Vos données ne sont jamais vendues. Elles sont conservées le temps strictement utile et hébergées dans l’Union européenne."] },
        { id: "droits", title: "5. Vos droits", body: ["Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement, d’opposition et de portabilité. Écrivez-nous à contact@maison-verone.fr.", "Vous pouvez également saisir la CNIL en cas de litige."] },
      ]}
    />
  );
}
