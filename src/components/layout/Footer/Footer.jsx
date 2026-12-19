import { Link } from "react-router-dom";
import { SITE, whatsappLink } from "../../../data/site";
import BrandMark from "../../ui/BrandMark";
import Icon from "../../ui/Icon";
import styles from "./Footer.module.css";

const FOOTER_LINKS = [
  { to: "/about", label: "About" },
  { to: "/courses", label: "Courses" },
  { to: "/faculty", label: "Faculty" },
  { to: "/events", label: "Events" },
  { to: "/admissions", label: "Admissions" },
  { to: "/products", label: "Harisree Musicals" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.cols}>
          <div>
            <Link className={styles.brand} to="/">
              <BrandMark />
              <span className={styles.name}><b>{SITE.shortName}</b><small>{SITE.subtitle}</small></span>
            </Link>
            <div className={styles.reach}>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />WhatsApp</a>
              {SITE.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`}><Icon name="phone" />{p.display}</a>
              ))}
              <a href={`mailto:${SITE.email}`}><Icon name="mail" />Email</a>
            </div>
          </div>
          {SITE.centres.map((c) => (
            <div key={c.name}>
              <h3>{c.name}</h3>
              <address>{c.lines.map((line, i) => <span key={i}>{line}<br /></span>)}</address>
            </div>
          ))}
        </div>
        <div className={styles.base}>
          <span>© {new Date().getFullYear()} {SITE.name}. All Rights Reserved.</span>
          <nav aria-label="Footer">
            {FOOTER_LINKS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
