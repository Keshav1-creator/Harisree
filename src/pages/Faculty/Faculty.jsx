import { useRef } from "react";
import { FACULTY } from "../../data/faculty";
import { SITE } from "../../data/site";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import PageHero from "../../components/sections/PageHero/PageHero";
import TeacherCard from "../../components/sections/TeacherCard/TeacherCard";
import VoiceQuote from "../../components/sections/VoiceQuote/VoiceQuote";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./Faculty.module.css";

export default function Faculty() {
  const scope = useRef(null);
  usePageMeta({
    title: "Faculty",
    description: `Meet the teachers at ${SITE.name}: ${FACULTY.map((t) => t.name).join(", ")}.`,
  });
  useReveal(scope);

  return (
    <div ref={scope}>
      <PageHero
        title="Guidance that stays with you"
        lead="Dedicated teachers who meet every student with expertise, patience and encouragement."
        photo="guitar2"
        frame="var(--color-logo-teal)"
        shape="round"
      >
        <Button to="/courses">See what they teach</Button>
      </PageHero>

      <section className="section" aria-labelledby="faculty-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <div>
              <h2 className="h2" id="faculty-title">Teachers who inspire the next note</h2>
              <p>
                Our faculty brings experience from performance and education into every classroom. Get to know the
                people who make learning feel personal.
              </p>
            </div>
          </div>
          <div className={styles.grid} data-stagger>
            {FACULTY.map((t) => <TeacherCard key={t.name} teacher={t} detailed />)}
          </div>
        </div>
      </section>

      <VoiceQuote showNumbers={false} />
      <div className={styles.spacer} />
      <JoinCTA />
    </div>
  );
}
