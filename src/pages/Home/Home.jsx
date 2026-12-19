import { useRef } from "react";
import { Link } from "react-router-dom";
import { SITE } from "../../data/site";
import { FACULTY } from "../../data/faculty";
import { EVENTS } from "../../data/events";
import { gsap, useGSAP, MOTION_OK } from "../../lib/gsap";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import Photo from "../../components/ui/Photo";
import SectionHead from "../../components/ui/SectionHead";
import CourseKeys from "../../components/sections/CourseKeys/CourseKeys";
import CourseFamilies from "../../components/sections/CourseFamilies/CourseFamilies";
import TeacherCard from "../../components/sections/TeacherCard/TeacherCard";
import VoiceQuote from "../../components/sections/VoiceQuote/VoiceQuote";
import EventCard from "../../components/sections/EventCard/EventCard";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./Home.module.css";

// Copy on this page is the live site's wording (home, faculty and events pages).
const HIGHLIGHTS = [
  { icon: "heart", title: "Learn with care", text: "Small, encouraging sessions shaped around every student.", tone: "" },
  { icon: "stage", title: "Perform with confidence", text: "Build real stage experience through concerts and recitals.", tone: "tile--cream" },
  { icon: "spark", title: "Grow for life", text: "A creative foundation that lasts beyond the classroom.", tone: "tile--leaf" },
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
          .from("[data-keys]", { y: 40, autoAlpha: 0, duration: 0.8 }, 0.4);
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
              <p className={styles.kicker}>{SITE.name}</p>
              <h1 id="hero-title" className="h1">Where every note finds its voice.</h1>
              <p className={`lead ${styles.lead}`}>
                Thoughtful music education for curious beginners, committed learners, and every dream in between.
              </p>
              <div className={styles.actions}>
                <Button to="/courses">Explore courses</Button>
                <Button to="/contact" variant="ghost">Talk to us</Button>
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
                <i><Icon name="note" /></i><span>Learn the music you love.</span>
              </div>
              <div className={styles.seal} data-tag>
                <span>Est.</span><b>Music<br />with meaning</b>
              </div>
              <div className={`${styles.tag} ${styles.tag2}`} data-tag>
                <i><Icon name="stage" /></i><span>Annual Music Concert<small>Main auditorium • 5:30 PM</small></span>
              </div>
            </div>
          </div>

          <div data-keys><CourseKeys className={styles.keys} /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="courses-title">
        <div className="wrap">
          <SectionHead
            id="courses-title"
            title="Choose your rhythm."
            link={{ to: "/courses", label: "View all courses" }}
          />
          <CourseFamilies />
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="faculty-title">
        <div className="wrap">
          <SectionHead
            id="faculty-title"
            title="Teachers who inspire the next note."
            intro="Dedicated teachers who meet every student with expertise, patience and encouragement."
            link={{ to: "/faculty", label: "Meet the mentors" }}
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
            <h2 className="h2" id="why-title">More than lessons. A lifelong love of music.</h2>
            <p className={styles.intro}>
              At Harisree, students learn the craft behind the music in a warm, focused environment. Our classes blend
              strong fundamentals with joyful discovery.
            </p>
            <div className={styles.whyPhoto}><Photo name="guitar" alt="A student's hands on an acoustic guitar" sizes="(max-width: 1080px) 100vw, 440px" /></div>
          </div>
          <div className={styles.points} data-stagger>
            {HIGHLIGHTS.map((r) => (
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
            title="Moments worth showing up for."
            intro="We believe performance is a beautiful part of learning. Join us, cheer someone on, or discover something new."
            link={{ to: "/events", label: "Enquire about events" }}
          />
          <div className={styles.events} data-stagger>
            {EVENTS.map((e) => <EventCard key={e.id} event={e} showDate={false} />)}
          </div>
        </div>
      </section>

      <JoinCTA
        title="Find the confidence to be heard."
        text="From the very first note to the spotlight, our teachers make every milestone feel possible."
        actions={
          <>
            <Button variant="deep" to="/admissions">Start your journey</Button>
          </>
        }
      />
    </div>
  );
}
