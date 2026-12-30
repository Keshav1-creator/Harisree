/** Plucked tone for the swara keys. Web Audio only, no files. Starts on first tap. */
const SA = 261.63;
let ctx;

const audio = () => (ctx ||= new (window.AudioContext || window.webkitAudioContext)());

export function playSwara(semitones) {
  const c = audio();
  const t = c.currentTime;
  const f = SA * Math.pow(2, semitones / 12);
  const len = 1.5;

  const out = c.createGain();
  out.gain.setValueAtTime(0, t);
  out.gain.linearRampToValueAtTime(0.22, t + 0.015);
  out.gain.exponentialRampToValueAtTime(0.0008, t + len);

  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(f * 7, t);
  lp.frequency.exponentialRampToValueAtTime(f * 2, t + len);
  out.connect(lp).connect(c.destination);

  [[1, 1], [2, 0.45], [3, 0.22], [4, 0.1]].forEach(([h, a]) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = h === 1 ? "triangle" : "sine";
    o.frequency.value = f * h;
    g.gain.value = a;
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + len + 0.05);
  });
}
