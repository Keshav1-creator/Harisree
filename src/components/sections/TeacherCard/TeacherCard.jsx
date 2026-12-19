import styles from "./TeacherCard.module.css";

/** Name-tag card with a colour portrait slot, ready for a real photo later. */
export default function TeacherCard({ teacher, detailed = false }) {
  const { initials, name, role, bio, subjects, color, lead } = teacher;
  return (
    <article className={`card card--hover ${styles.card} ${lead && !detailed ? styles.lead : ""} ${detailed ? styles.detailed : ""}`} style={{ "--c": color }}>
      <div className={styles.face}><span aria-hidden="true">{initials}</span></div>
      <h3>{name}</h3>
      {lead && <span className={`pill ${styles.badge}`}>{role}</span>}
      {!lead && detailed && <p className={styles.role}>{role}</p>}
      <p>{detailed ? bio : subjects}</p>
    </article>
  );
}
