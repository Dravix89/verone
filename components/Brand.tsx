import Link from "next/link";
import Seal from "./Seal";
import styles from "./Brand.module.css";
export default function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`${styles.brand} ${light ? styles.light : ""}`} aria-label="Maison Vérone, accueil">
      <Seal size={52} />
      <span><strong>VÉRONE</strong><small>Haute Joaillerie · Paris</small></span>
    </Link>
  );
}
