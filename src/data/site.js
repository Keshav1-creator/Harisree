/** Single source of truth for academy contact details. */
export const SITE = {
  name: "Harisree Jeevan's Music Academy",
  shortName: "Harisree",
  subtitle: "Jeevan's Music Academy",
  city: "Kozhikode",
  whatsapp: "919744547790",
  email: "jeevannandan@gmail.com",
  phones: [
    { display: "+91 97445 47790", tel: "+919744547790" },
    { display: "+91 73563 58460", tel: "+917356358460" },
  ],
  centres: [
    {
      name: "Pantheerankavu",
      lines: ["2nd Floor, Ayisha Building", "near Ponkudam Jewellery", "Old Manakkadavu Road"],
    },
    {
      name: "Eranjippalam",
      lines: ["3rd Floor, City Light Building", "near Surya Silks", "Wayanad Road"],
    },
  ],
};

export const NAV_LINKS = [
  { to: "/about", label: "About" },
  { to: "/courses", label: "Courses" },
  { to: "/faculty", label: "Faculty" },
  { to: "/events", label: "Events" },
  { to: "/products", label: "Shop" },
  { to: "/contact", label: "Contact" },
];

/** wa.me link, optionally with a prefilled message. */
export function whatsappLink(message) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Google Maps search link for a centre (no coordinates invented). */
export function mapsLink(centre) {
  const query = [SITE.name, ...centre.lines, centre.name, SITE.city].join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
