import { ADMISSION_STEPS } from "../../../data/admissions";
import { SITE, whatsappLink } from "../../../data/site";
import Button from "../../ui/Button";
import styles from "./JoinCTA.module.css";

/** Gold call-to-action card with the four admission steps. */
export default function JoinCTA({ title = "Ready for your first class?", text, showSteps = true, actions }) {
  return (
    <section className={`section section--flush-top`} aria-labelledby="join-title">
      <div className="wrap">
        <div className={styles.card} data-reveal>
          <div className={styles.top}>
            <div>
              <h2 className="h2" id="join-title">{title}</h2>
              {text !== false && (
                <p>{text ?? "Tell us about the learner and the course you have in mind. We'll guide you through the rest."}</p>
              )}
            </div>
            <div className={styles.actions}>
              {actions ?? (
                <>
                  <Button variant="deep" href={whatsappLink()} icon="whatsapp">Enquire on WhatsApp</Button>
                  <Button variant="ghost" href={`tel:${SITE.phones[0].tel}`} icon="phone">Call us</Button>
                </>
              )}
            </div>
          </div>
          {showSteps && (
            <ol className={styles.steps}>
              {ADMISSION_STEPS.map((s) => (
                <li key={s.title}><b>{s.title}</b><span>{s.text}</span></li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
