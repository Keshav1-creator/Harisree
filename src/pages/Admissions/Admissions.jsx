import { useRef } from "react";
import { ADMISSION_STEPS } from "../../data/admissions";
import { SITE, whatsappLink } from "../../data/site";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import PageHero from "../../components/sections/PageHero/PageHero";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./Admissions.module.css";

export default function Admissions() {
  const scope = useRef(null);
  usePageMeta({
    title: "Admissions",
    description: `How to join ${SITE.name}: choose a course, send an enquiry, meet the academy and begin your classes.`,
  });
  useReveal(scope);

  return (
    <div ref={scope}>
      <PageHero
        title="Start with one brave note"
        lead="We make beginning your musical journey simple, friendly and personal."
        photo="piano"
        frame="var(--color-leaf)"
        shape="round"
      >
        <Button href={whatsappLink("Hi Harisree! I'd like to enquire about admission.")} icon="whatsapp">Enquire on WhatsApp</Button>
        <Button to="/courses" variant="ghost">Browse courses</Button>
      </PageHero>

      <section className="section" aria-labelledby="path-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <div>
              <h2 className="h2" id="path-title">A clear path to your next chapter</h2>
              <p>
                Whether you are enrolling a young learner or returning to a passion you love, we're here to help you
                choose with confidence.
              </p>
            </div>
          </div>
          <ol className={styles.steps} data-stagger>
            {ADMISSION_STEPS.map((s, i) => (
              <li key={s.title}>
                <span className={styles.n} aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <JoinCTA
        title="Ready when you are"
        text="Send us a quick message and we'll guide you through the next step."
        showSteps={false}
      />
    </div>
  );
}
