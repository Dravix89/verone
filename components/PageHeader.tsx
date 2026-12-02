import Photo from "./Photo";
import styles from "./PageHeader.module.css";

export default function PageHeader({
  title,
  em,
  text,
  img,
}: {
  badge?: string;
  title: string;
  em: string;
  text: string;
  img: string;
}) {
  return (
    <section className={`wrap ${styles.head}`}>
      <div>
        <h1>
          {title} <em>{em}</em>
        </h1>
        <p className={styles.text}>{text}</p>
      </div>
      <Photo src={img} alt={em} className={styles.img} priority />
    </section>
  );
}
