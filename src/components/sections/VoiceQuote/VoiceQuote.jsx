import { COURSES } from "../../../data/courses";
import { FACULTY, FACULTY_QUOTE } from "../../../data/faculty";
import { SITE } from "../../../data/site";
import styles from "./VoiceQuote.module.css";

/** The faculty's own quote on rosewood, with numbers derived from the data. */
export default function VoiceQuote({ showNumbers = true }) {
  return (
    <section className={`section ${styles.voice}`} aria-label="Our approach">
      <div className={`wrap ${styles.grid} ${showNumbers ? "" : styles.solo}`}>
        <figure data-reveal>
          <blockquote>{FACULTY_QUOTE}</blockquote>
          <figcaption>The Harisree faculty</figcaption>
        </figure>
        {showNumbers && (
          <div className={styles.nums} data-stagger>
            <div className={styles.num}><b>{COURSES.length}</b><span>Courses, from Carnatic to keyboard</span></div>
            <div className={styles.num}><b>{FACULTY.length}</b><span>Teachers</span></div>
            <div className={`${styles.num} ${styles.wide}`}>
              <b>{SITE.centres.length}</b>
              <span>Centres in {SITE.city}: {SITE.centres.map((c) => c.name).join(" and ")}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
