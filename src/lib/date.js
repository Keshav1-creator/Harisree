const parts = (iso) => {
  const d = new Date(`${iso}T00:00:00`);
  return {
    day: d.toLocaleDateString("en-IN", { day: "2-digit" }),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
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
