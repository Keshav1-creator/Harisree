import Icon from "../../ui/Icon";
import Photo from "../../ui/Photo";
import { formatDate, isPast } from "../../../lib/date";
import styles from "./EventCard.module.css";

export default function EventCard({ event, showDate = true }) {
  const d = formatDate(event.date);
  const past = isPast(event.date);
  return (
    <article className={`card card--hover ${styles.event}`}>
      <div className={styles.media}>
        <Photo name={event.photo} alt="" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px" />
        {showDate && (
          <time className={styles.date} dateTime={event.date}>
            <b>{d.day}</b><span>{d.month}</span><small>{d.year}</small>
          </time>
        )}
        {past && <span className={styles.status}>Past event</span>}
      </div>
      <div className={styles.body}>
        <span className={styles.where}><Icon name="pin" />{event.venue}{showDate && ` · ${event.time}`}</span>
        <h3>{event.title}</h3>
        <p>{event.description}</p>
      </div>
    </article>
  );
}
