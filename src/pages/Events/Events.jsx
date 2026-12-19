import { useRef } from "react";
import { EVENTS } from "../../data/events";
import { SITE, whatsappLink } from "../../data/site";
import { isPast } from "../../lib/date";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import PageHero from "../../components/sections/PageHero/PageHero";
import EventCard from "../../components/sections/EventCard/EventCard";
import JoinCTA from "../../components/sections/JoinCTA/JoinCTA";
import styles from "./Events.module.css";

const byDate = (a, b) => a.date.localeCompare(b.date);
const ASK_NEXT = "Hi Harisree! Please let me know about upcoming concerts and workshops.";

export default function Events() {
  const scope = useRef(null);
  usePageMeta({
    title: "Events",
    description: `Concerts, workshops and masterclasses at ${SITE.name}, ${SITE.city}.`,
  });
  useReveal(scope);

  const upcoming = EVENTS.filter((e) => !isPast(e.date)).sort(byDate);
  const past = EVENTS.filter((e) => isPast(e.date)).sort(byDate).reverse();

  return (
    <div ref={scope}>
      <PageHero
        title="Moments worth showing up for"
        lead="Concerts, workshops and occasions that bring our community together. We believe performance is a beautiful part of learning. Join us, cheer someone on, or discover something new."
        photo="drums"
        frame="var(--color-hibiscus)"
      >
        <Button href={whatsappLink(ASK_NEXT)} icon="whatsapp">Ask about upcoming events</Button>
      </PageHero>

      <section className="section" aria-labelledby="upcoming-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <div>
              <h2 className="h2" id="upcoming-title">Coming up</h2>
              <p>Dates for concerts, recitals and workshops.</p>
            </div>
          </div>
          {upcoming.length ? (
            <div className={styles.grid} data-stagger>
              {upcoming.map((e) => <EventCard key={e.id} event={e} />)}
            </div>
          ) : (
            <div className={styles.empty} data-reveal>
              <span className={styles.emptyIcon}><Icon name="calendar" /></span>
              <div>
                <h3>New dates are being planned</h3>
                <p>Message us on WhatsApp and we'll tell you when the next concert or workshop is announced.</p>
              </div>
              <Button variant="deep" href={whatsappLink(ASK_NEXT)} icon="whatsapp">Keep me posted</Button>
            </div>
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="section section--flush-top" aria-labelledby="past-title">
          <div className="wrap">
            <div className="head" data-reveal>
              <div>
                <h2 className="h2" id="past-title">Recent events</h2>
                <p>A look back at where our students performed and learned.</p>
              </div>
            </div>
            <div className={styles.grid} data-stagger>
              {past.map((e) => <EventCard key={e.id} event={e} />)}
            </div>
          </div>
        </section>
      )}

      <JoinCTA
        title="Something special is always being prepared"
        text="Ask us about the next concert or workshop, or about joining a class to take part."
        showSteps={false}
      />
    </div>
  );
}
