import { useRef } from "react";
import { ADMISSION_STEPS } from "../../data/admissions";
import { Link } from "react-router-dom";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import PageHero from "../../components/sections/PageHero/PageHero";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./Admissions.module.css";

export default function Admissions() {
  const scope = useRef(null);
  usePageMeta({ title: "Admissions" });
  useReveal(scope);

  return (
    <div ref={scope}>
      <PageHero
        title="Start with one brave note."
        lead="We make beginning your musical journey simple, friendly and personal."
        photo="piano"
        frame="var(--color-leaf)"
        shape="round"
      />

      <section className="section" aria-labelledby="path-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <div>
              <h2 className="h2" id="path-title">A clear path to your next chapter.</h2>
              <p>
                Whether you are enrolling a young learner or returning to a passion you love, we're here to help you
                choose with confidence.
              </p>
            </div>
            <Link className="tlink" to="/courses">Browse courses</Link>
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

      <JoinCTA showSteps={false} />
    </div>
  );
}
