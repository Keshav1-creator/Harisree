import { Link } from "react-router-dom";
import { FAMILIES, coursesByFamily } from "../../../data/courses";
import Icon from "../../ui/Icon";
import Photo from "../../ui/Photo";
import styles from "./CourseFamilies.module.css";

/** Home page course overview: three colour-coded families, each course links to its card on /courses. */
export default function CourseFamilies() {
  return (
    <div className={styles.families} data-stagger>
      {FAMILIES.map((fam) => (
        <div key={fam.id} className={`${styles.family} ${styles[fam.id]}`}>
          <h3><i><Icon name={fam.icon} /></i>{fam.title}</h3>
          <p className={styles.famText}>{fam.text}</p>
          <ul>
            {coursesByFamily(fam.id).map((c) => (
              <li key={c.id}>
                <Link to={`/courses#${c.id}`}>
                  <span className={styles.thumb}>
                    {c.photo ? <Photo name={c.photo} sizes="52px" /> : <Icon name={c.icon} />}
                  </span>
                  <span><b>{c.title}</b><small>{c.subtitle}</small></span>
                  <Icon name="arrow" className={styles.arrow} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
