import { useRef } from "react";
import { EVENTS } from "../../data/events";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import PageHero from "../../components/sections/PageHero/PageHero";
import EventCard from "../../components/sections/EventCard/EventCard";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./Events.module.css";

const byDate = (a, b) => a.date.localeCompare(b.date);

export default function Events() {
  const scope = useRef(null);
  usePageMeta({ title: "Events" });
  useReveal(scope);

  return (
    <div ref={scope}>
      <PageHero
        title="Moments worth showing up for."
        lead="Concerts, workshops and occasions that bring our community together. We believe performance is a beautiful part of learning. Join us, cheer someone on, or discover something new."
        photo="drums"
        frame="var(--color-hibiscus)"
      >
        <Button to="/contact">Enquire about events</Button>
      </PageHero>

      <section className="section" aria-labelledby="events-list-title">
        <div className="wrap">
          <h2 id="events-list-title" className="sr-only">Events</h2>
          <div className={styles.grid} data-stagger>
            {[...EVENTS].sort(byDate).map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </div>
      </section>

      <JoinCTA
        title="Something special is always being prepared."
        text={false}
        showSteps={false}
        actions={<Button variant="deep" to="/contact">Contact the academy</Button>}
      />
    </div>
  );
}
