import { Link } from "react-router-dom";
import { COURSES } from "../../../data/courses";
import Icon from "../../ui/Icon";
import styles from "./CourseKeys.module.css";

/** Dark band under the home hero: one colourful key per course, linking to its card on /courses. */
export default function CourseKeys({ className = "" }) {
  return (
    <nav className={`${styles.band} ${className}`} aria-label="Courses">
      <div className={styles.label}>
        <b>{COURSES.length} courses to choose from</b>
        <span>For every age and every starting point</span>
      </div>
      <ul className={styles.keys}>
        {COURSES.map((c) => (
          <li key={c.id}>
            <Link className={styles.key} to={`/courses#${c.id}`} aria-label={c.title}>
              <Icon name={c.icon} />
              <span>{c.key}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
