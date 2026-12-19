const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parts = (iso) => {
  const d = new Date(`${iso}T00:00:00`);
  return {
    day: String(d.getDate()).padStart(2, "0"),
    month: MONTHS[d.getMonth()],
    year: d.getFullYear(),
    weekday: d.toLocaleDateString("en-IN", { weekday: "long" }),
    long: d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }),
  };
};

export const formatDate = parts;

/** True when the event day is before today. */
export function isPast(iso, today = new Date()) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return new Date(`${iso}T00:00:00`) < start;
}
