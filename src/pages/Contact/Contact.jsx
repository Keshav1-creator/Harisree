import { useRef } from "react";
import { SITE, whatsappLink, mapsLink } from "../../data/site";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import PageHero from "../../components/sections/PageHero/PageHero";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./Contact.module.css";

export default function Contact() {
  const scope = useRef(null);
  usePageMeta({
    title: "Contact",
    description: `Call ${SITE.phones.map((p) => p.display).join(" or ")}, WhatsApp or visit our centres at ${SITE.centres.map((c) => c.name).join(" and ")}, ${SITE.city}.`,
  });
  useReveal(scope);

  return (
    <div ref={scope}>
      <PageHero
        title="Let's make music happen"
        lead="Questions, enquiries, or a first hello. We'd love to hear from you."
        photo="guitar"
        frame="var(--color-marigold)"
        shape="wide"
      >
        <Button href={whatsappLink()} icon="whatsapp">Message on WhatsApp</Button>
        <Button href={`tel:${SITE.phones[0].tel}`} variant="ghost" icon="phone">Call {SITE.phones[0].display}</Button>
      </PageHero>

      <section className="section" aria-label="Contact details and centres">
        <div className={`wrap ${styles.grid}`}>
          <div>
            <h2 className="h2" data-reveal>We're here to help</h2>
            <ul className={styles.channels} data-stagger>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="card card--hover">
                  <i className={styles.wa}><Icon name="whatsapp" /></i>
                  <span><small>WhatsApp</small><b>Message the academy</b></span>
                  <Icon name="external" className={styles.go} />
                </a>
              </li>
              {SITE.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="card card--hover">
                    <i><Icon name="phone" /></i>
                    <span><small>Phone</small><b>{p.display}</b></span>
                    <Icon name="arrow" className={styles.go} />
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${SITE.email}`} className="card card--hover">
                  <i className={styles.mail}><Icon name="mail" /></i>
                  <span><small>Email</small><b className={styles.email}>{SITE.email}</b></span>
                  <Icon name="arrow" className={styles.go} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="h2" data-reveal>Two places to learn</h2>
            <div className={styles.centres} data-stagger>
              {SITE.centres.map((c, i) => (
                <article key={c.name} className={`${styles.centre} ${i ? styles.alt : ""}`}>
                  <h3><Icon name="pin" />{c.name}</h3>
                  <address>{c.lines.map((line, j) => <span key={j}>{line}<br /></span>)}{SITE.city}</address>
                  <a className="tlink" href={mapsLink(c)} target="_blank" rel="noopener noreferrer">Find on Google Maps</a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <JoinCTA
        title="Find the right class, in the right place"
        text="Tell us which centre is closest and what you'd like to learn. We'll suggest a class and timing."
        showSteps={false}
      />
    </div>
  );
}
