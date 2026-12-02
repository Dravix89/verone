import styles from "./Seal.module.css";
export default function Seal({ size = 56 }: { size?: number }) {
  return (
    <span
      className={styles.seal}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg
        className={styles.icon}
        viewBox="0 0 48 48"
        fill="none"
        stroke="#f1efe8"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M24 8 40 24 24 40 8 24Z" />
        <path d="M16.5 18.5 24 31l7.5-12.5" />
      </svg>
    </span>
  );
}
