import Photo from "../../ui/Photo";
import styles from "./PageHero.module.css";

/**
 * Inner page hero: title, lead and actions on sandal, with one framed photo.
 * `frame` picks the offset colour.
 */
export default function PageHero({ id = "page-title", title, lead, children, photo, photoAlt = "", frame = "var(--color-hibiscus)", shape = "arch" }) {
  return (
    <section className={styles.hero} aria-labelledby={id}>
      <div className={`wrap ${styles.grid} ${photo ? "" : styles.single}`}>
        <div className={styles.copy} data-page-hero>
          <h1 id={id} className="h1">{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children && <div className={styles.actions}>{children}</div>}
        </div>
        {photo && (
          <div className={`frame ${styles.photo} ${styles[shape]}`} style={{ "--frame": frame }} data-page-hero-photo>
            <Photo name={photo} alt={photoAlt} priority sizes="(max-width: 1080px) 100vw, 480px" />
          </div>
        )}
      </div>
    </section>
  );
}
