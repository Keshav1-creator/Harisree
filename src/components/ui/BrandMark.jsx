import styles from "./BrandMark.module.css";

export default function BrandMark({ size = 50 }) {
  return (
    <span className={styles.mark} style={{ width: size, height: size }}>
      <picture>
        <source type="image/webp" srcSet="/images/logo-mark.webp" />
        <img src="/images/logo-mark.png" width="128" height="128" alt="" decoding="async" />
      </picture>
    </span>
  );
}
