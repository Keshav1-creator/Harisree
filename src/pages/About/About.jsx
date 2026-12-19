import { useRef } from "react";
import { COURSES } from "../../data/courses";
import { FACULTY } from "../../data/faculty";
import { SITE } from "../../data/site";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import PageHero from "../../components/sections/PageHero/PageHero";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./About.module.css";

const PURPOSE = [
  { icon: "eye", title: "Our vision", text: "To be a trusted creative space where students discover discipline, confidence and the joy of music.", tone: "tile--cream" },
  { icon: "compass", title: "Our mission", text: "To provide accessible, high-quality music education guided by experienced, caring mentors.", tone: "tile--leaf" },
];

const VALUES = [
  { icon: "heart", title: "Student first", text: "Every learner deserves patient attention, meaningful feedback and room to grow.", tone: "" },
  { icon: "book", title: "Rooted in craft", text: "We respect musical foundations while keeping each lesson lively and relevant.", tone: "tile--cream" },
  { icon: "spark", title: "Joy in progress", text: "We celebrate the first note, the brave performance, and everything in between.", tone: "tile--blush" },
];

export default function About() {
  const scope = useRef(null);
  usePageMeta({
    title: "About",
    description: `About ${SITE.name}: patient teachers, structured learning and a supportive community in ${SITE.city}.`,
  });
  useReveal(scope);

  return (
    <div ref={scope}>
      <PageHero
        title="Music teaches us to listen differently"
        lead="Harisree Jeevan's Music Academy brings committed teachers, structured learning and a supportive community together, for children and adults."
        photo="violin2"
        frame="var(--color-marigold)"
      >
        <Button to="/courses">Browse courses</Button>
        <Button to="/faculty" variant="ghost">Meet the faculty</Button>
      </PageHero>

      <section className="section" aria-labelledby="story-title">
        <div className={`wrap ${styles.story}`}>
          <div data-reveal>
            <h2 className="h2" id="story-title">A creative home for every kind of musician</h2>
            <p className={styles.copy}>
              Harisree Jeevan's Music Academy was built on a simple belief: great teaching can help every student
              discover a deeper connection with music.
            </p>
            <p className={styles.copy}>
              We bring together committed teachers, structured learning, and a supportive community so that children
              and adults can develop skill, confidence, and their own musical voice.
            </p>
          </div>
          <div className={styles.facts} data-stagger>
            <div className={styles.fact}><b>{COURSES.length}</b><span>Courses, from Carnatic vocal to keyboard</span></div>
            <div className={styles.fact}><b>{FACULTY.length}</b><span>Teachers, led by founder Jeevan Nandan</span></div>
            <div className={`${styles.fact} ${styles.factWide}`}>
              <b>{SITE.centres.length}</b>
              <span>Centres in {SITE.city}: {SITE.centres.map((c) => c.name).join(" and ")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="purpose-title">
        <div className={`wrap ${styles.purpose}`}>
          <h2 className="h2" id="purpose-title" data-reveal>Learn deeply. Express freely.</h2>
          <div className={styles.twoUp} data-stagger>
            {PURPOSE.map((p) => (
              <div key={p.title} className={`tile ${p.tone} ${styles.whiteTile}`}>
                <span className="tile__icon"><Icon name={p.icon} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <div>
              <h2 className="h2" id="values-title">Built around the learner</h2>
              <p>What guides every class at Harisree.</p>
            </div>
          </div>
          <div className={styles.values} data-stagger>
            {VALUES.map((v) => (
              <div key={v.title} className={`tile ${v.tone}`}>
                <span className="tile__icon"><Icon name={v.icon} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JoinCTA />
    </div>
  );
}
