import { useRef } from "react";
import { Link } from "react-router-dom";
import { SITE, whatsappLink } from "../../data/site";
import { FACULTY } from "../../data/faculty";
import { EVENTS } from "../../data/events";
import { COURSES } from "../../data/courses";
import { gsap, useGSAP, MOTION_OK } from "../../lib/gsap";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import Photo from "../../components/ui/Photo";
import SectionHead from "../../components/ui/SectionHead";
import SwaraKeys from "../../components/sections/SwaraKeys/SwaraKeys";
import CourseFamilies from "../../components/sections/CourseFamilies/CourseFamilies";
import TeacherCard from "../../components/sections/TeacherCard/TeacherCard";
import VoiceQuote from "../../components/sections/VoiceQuote/VoiceQuote";
import EventCard from "../../components/sections/EventCard/EventCard";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./Home.module.css";

const REASONS = [
  { icon: "heart", title: "Small, caring classes", text: "Patient attention and honest feedback for every learner.", tone: "" },
  { icon: "book", title: "Rooted in tradition", text: "Strong Carnatic and Western foundations, taught in a lively way.", tone: "tile--cream" },
  { icon: "stage", title: "Real stage experience", text: "Concerts, recitals and workshops through the year.", tone: "tile--blush" },
  { icon: "pin", title: "Close to home", text: `Two centres, at ${SITE.centres.map((c) => c.name).join(" and ")}.`, tone: "tile--leaf" },
];

export default function Home() {
  const scope = useRef(null);
  usePageMeta({});
  useReveal(scope);

  // Hero entrance and a light parallax on the photo stack.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero] > *", { y: 32, autoAlpha: 0, duration: 0.8, stagger: 0.1 })
          .from("[data-stack] [data-photo]", { scale: 0.92, autoAlpha: 0, duration: 0.9, stagger: 0.12 }, 0.15)
          .from("[data-stack] [data-tag]", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "back.out(1.8)" }, 0.7)
          .from("[data-swaras]", { y: 40, autoAlpha: 0, duration: 0.8 }, 0.4);
      });
      mm.add(`${MOTION_OK} and (min-width: 1081px)`, () => {
        gsap.utils.toArray("[data-stack] [data-depth]").forEach((el) => {
          gsap.to(el, {
            yPercent: -Number(el.dataset.depth),
            ease: "none",
            scrollTrigger: { trigger: "[data-stack]", start: "top top", end: "bottom top", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope }
  );

  return (
    <div ref={scope}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className="wrap">
          <div className={styles.heroGrid}>
            <div data-hero>
              <h1 id="hero-title" className="h1">Learn the music you love, at any age</h1>
              <p className={`lead ${styles.lead}`}>
                Carnatic vocal, violin, flute, tabla, keyboard, guitar, karaoke and classical dance. Patient teachers,
                small classes and real stage experience, for children and adults.
              </p>
              <div className={styles.actions}>
                <Button href={whatsappLink()} icon="whatsapp">Enquire on WhatsApp</Button>
                <Button to="/courses" variant="ghost">Browse courses</Button>
              </div>
              <div className={styles.places}>
                {SITE.centres.map((c) => (
                  <Link key={c.name} to="/contact"><Icon name="pin" />{c.name}</Link>
                ))}
              </div>
            </div>

            <div className={styles.stack} aria-hidden="true" data-stack>
              <div className={styles.pMain} data-photo data-depth="4"><Photo name="violinist" priority sizes="(max-width: 640px) 52vw, 300px" /></div>
              <div className={styles.pRound} data-photo data-depth="10"><Photo name="mic" priority sizes="(max-width: 640px) 38vw, 220px" /></div>
              <div className={styles.pWide} data-photo data-depth="7"><Photo name="piano" sizes="(max-width: 640px) 40vw, 230px" /></div>
              <div className={`${styles.tag} ${styles.tag1}`} data-tag>
                <i><Icon name="note" /></i><span>{COURSES.length} courses<small>for every age</small></span>
              </div>
              <div className={`${styles.tag} ${styles.tag2}`} data-tag>
                <i><Icon name="stage" /></i><span>Annual concert<small>students on stage</small></span>
              </div>
            </div>
          </div>

          <div data-swaras><SwaraKeys className={styles.swaras} /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="courses-title">
        <div className="wrap">
          <SectionHead
            id="courses-title"
            title="Pick your instrument"
            intro="Eight courses in three families. Every one starts from the very first lesson."
            link={{ to: "/courses", label: "See course details" }}
          />
          <CourseFamilies />
          <p className={styles.famNote} data-reveal>
            Our faculty also teach veena and drawing.{" "}
            <a className="tlink" href={whatsappLink("Hi Harisree! I'd like to know the timings for veena and drawing classes.")} target="_blank" rel="noopener noreferrer">
              Ask about timings
            </a>
          </p>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="faculty-title">
        <div className="wrap">
          <SectionHead
            id="faculty-title"
            title="Your teachers"
            intro="Experienced musicians who meet every student with patience and encouragement."
            link={{ to: "/faculty", label: "About the faculty" }}
          />
          <div className={styles.teachers} data-stagger>
            {FACULTY.map((t) => <TeacherCard key={t.name} teacher={t} />)}
          </div>
        </div>
      </section>

      <VoiceQuote />

      <section className={`section ${styles.why}`} aria-labelledby="why-title">
        <div className={`wrap ${styles.whyGrid}`}>
          <div data-reveal>
            <h2 className="h2" id="why-title">Why families choose Harisree</h2>
            <p className={styles.intro}>Great teaching helps every student find a deeper connection with music. This is what it looks like in class.</p>
            <div className={styles.whyPhoto}><Photo name="guitar" alt="A student's hands on an acoustic guitar" sizes="(max-width: 1080px) 100vw, 440px" /></div>
          </div>
          <div className={styles.points} data-stagger>
            {REASONS.map((r) => (
              <div key={r.title} className={`tile ${r.tone}`}>
                <span className="tile__icon"><Icon name={r.icon} /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="events-title">
        <div className="wrap">
          <SectionHead
            id="events-title"
            title="On stage at Harisree"
            intro="Performing is part of learning. Come and cheer someone on."
            link={{ to: "/events", label: "See event dates" }}
          />
          <div className={styles.events} data-stagger>
            {EVENTS.map((e) => <EventCard key={e.id} event={e} showDate={false} />)}
          </div>
        </div>
      </section>

      <JoinCTA />
    </div>
  );
}
