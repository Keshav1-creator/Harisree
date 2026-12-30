import { useRef } from "react";
import { playSwara } from "../../../lib/swaraAudio";
import styles from "./SwaraKeys.module.css";

// Mayamalavagowla: the first raga every Carnatic student learns. Value is semitones above Sa.
const SWARAS = [
  ["Sa", "സ", 0], ["Ri", "രി", 1], ["Ga", "ഗ", 4], ["Ma", "മ", 5],
  ["Pa", "പ", 7], ["Dha", "ധ", 8], ["Ni", "നി", 11], ["Sa", "സ", 12],
];

export default function SwaraKeys({ className = "" }) {
  const timers = useRef({});

  const press = (e, semitones, i) => {
    playSwara(semitones);
    const key = e.currentTarget;
    key.classList.add(styles.on);
    clearTimeout(timers.current[i]);
    timers.current[i] = setTimeout(() => key.classList.remove(styles.on), 160);
  };

  return (
    <div className={`${styles.swaras} ${className}`} role="group" aria-label="Tap a swara to hear it">
      <div className={styles.label}>
        <b>Try the first lesson</b>
        <span>Tap the swaras of Mayamalavagowla</span>
      </div>
      <div className={styles.keys}>
        {SWARAS.map(([name, ml, st], i) => (
          <button key={i} type="button" className={styles.key} onClick={(e) => press(e, st, i)}>
            {name}
            <small lang="ml">{ml}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
