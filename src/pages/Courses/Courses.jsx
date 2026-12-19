import { useRef } from "react";
import { FAMILIES, COURSES, coursesByFamily } from "../../data/courses";
import { SITE, whatsappLink } from "../../data/site";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import Photo from "../../components/ui/Photo";
import PageHero from "../../components/sections/PageHero/PageHero";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./Courses.module.css";

const enquiry = (course) => whatsappLink(`Hi Harisree! I'd like to know more about the ${course} classes.`);

function CourseCard({ course: c }) {
  return (
    <article id={c.id} className={`card card--hover ${styles.course}`}>
      <div className={styles.media}>
        {c.photo
          ? <Photo name={c.photo} alt="" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 300px" />
          : <span className={styles.iconArt}><Icon name={c.icon} /></span>}
      </div>
      <div className={styles.body}>
        <span className={styles.sub}>{c.subtitle}</span>
        <h3>{c.title}</h3>
        <p>{c.summary}</p>
        <a
          className={styles.ask}
          href={enquiry(c.title)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask about ${c.title} on WhatsApp`}
        >
          Ask on WhatsApp <Icon name="arrow" />
        </a>
      </div>
    </article>
  );
}

export default function Courses() {
  const scope = useRef(null);
  usePageMeta({
    title: "Courses",
    description: `${COURSES.map((c) => c.title).join(", ")} classes in ${SITE.city}, for every age and starting point.`,
  });
  useReveal(scope);

  return (
    <div ref={scope}>
      <PageHero
        title="Learn the music you love"
        lead="Thoughtfully designed lessons for every age and every starting point. Whether you are picking up an instrument for the first time or shaping your performance skills, there is a place for you here."
        photo="violin"
        frame="var(--color-leaf)"
        shape="wide"
      >
        <Button href={whatsappLink("Hi Harisree! I'd like to ask about a course.")} icon="whatsapp">Ask about a course</Button>
        <Button to="/admissions" variant="ghost">How admissions work</Button>
      </PageHero>

      <section className="section" aria-label="Courses">
        <div className={`wrap ${styles.families}`}>
          {FAMILIES.map((fam) => (
            <div key={fam.id} className={`${styles.family} ${styles[fam.id]}`} aria-labelledby={`${fam.id}-title`} role="region">
              <h2 className={styles.famTitle} id={`${fam.id}-title`} data-reveal>
                <i><Icon name={fam.icon} /></i>{fam.title}
              </h2>
              <div className={styles.grid} data-stagger>
                {coursesByFamily(fam.id).map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="also-title">
        <div className="wrap">
          <div className={styles.also} data-reveal>
            <div>
              <h2 id="also-title">Not sure where to begin?</h2>
              <p>
                Tell us what you enjoy and we'll help you find the right class. Our faculty also teach veena and drawing.
              </p>
            </div>
            <Button variant="deep" href={whatsappLink("Hi Harisree! I'm not sure which course to choose. Can you help?")} icon="whatsapp">
              Get a recommendation
            </Button>
          </div>
        </div>
      </section>

      <JoinCTA />
    </div>
  );
}
