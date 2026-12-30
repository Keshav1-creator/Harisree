/** Single source of truth for academy contact details. */
export const SITE = {
  name: "Harisree Jeevan's Music Academy",
  shortName: "Harisree",
  subtitle: "Jeevan's Music Academy",
  whatsapp: "919744547790",
  email: "jeevannandan@gmail.com",
  phones: [
    { display: "+91 97445 47790", tel: "+919744547790" },
    { display: "+91 73563 58460", tel: "+917356358460" },
  ],
  centres: [
    {
      name: "Pantheerankavu",
      lines: ["2nd Floor, Ayisha Building", "Near Ponkudam Jewellery", "Old Manakkadavu Road", "Calicut-19, Keralam"],
    },
    {
      name: "Eranhipaalam",
      lines: ["1st Floor, R K Building", "Near Galaxy Apartments", "Sarovaram Bio Park", "Calicut-20, Keralam"],
    },
  ],
};

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/courses", label: "Courses" },
  { to: "/faculty", label: "Faculty" },
  { to: "/events", label: "Events" },
  { to: "/products", label: "Harisree Musicals" },
  { to: "/contact", label: "Contact" },
];

/** wa.me link, optionally with a prefilled message. */
export function whatsappLink(message) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

