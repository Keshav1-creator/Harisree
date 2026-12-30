import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import styles from "./NotFound.module.css";

export default function NotFound() {
  usePageMeta({ title: "Page Not Found" });
  return (
    <section className={styles.wrap} aria-labelledby="nf-title">
      <div className="wrap">
        <div className={styles.inner}>
          <picture>
            <source type="image/webp" srcSet="/images/logo-mark.webp" />
            <img className={styles.mark} src="/images/logo-mark.png" width="128" height="128" alt="" />
          </picture>
          <p className={styles.code}>404</p>
          <h1 id="nf-title" className="h2">Page Not Found</h1>
          <div className={styles.actions}>
            <Button to="/">Home</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
