import Image from "next/image";
import styles from "./Photo.module.css";

type Props = {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
};

export default function Photo({
  src,
  alt,
  className = "",
  caption,
  priority = false,
  sizes = "(max-width:900px) 92vw,45vw",
}: Props) {
  return (
    <figure className={`${styles.photo} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
    </figure>
  );
}
