/** The eight courses, grouped into three families. title, subtitle and summary match the live /courses page word for word; `short` is the home page one-liner, `key` the label on the home course strip. */
export const FAMILIES = [
  { id: "instruments", title: "Instruments", icon: "note" },
  { id: "voice", title: "Voice", icon: "mic" },
  { id: "rhythm", title: "Rhythm and dance", icon: "drum" },
];

export const COURSES = [
  {
    id: "violin", key: "Violin", family: "instruments", title: "Violin", subtitle: "Eastern violin",
    short: "Bowing, gamakas, Indian violin",
    summary: "Learn bowing, gamakas and the expressive language of Indian violin.",
    photo: "violin", icon: "note",
  },
  {
    id: "flute", key: "Flute", family: "instruments", title: "Flute", subtitle: "Carnatic & Hindustani",
    short: "Carnatic and Hindustani",
    summary: "Develop breath control, fingering and melodic confidence.",
    icon: "flute",
  },
  {
    id: "keyboard", key: "Keyboard", family: "instruments", title: "Keyboard & Piano", subtitle: "Western & contemporary",
    short: "Technique and chords",
    summary: "Explore foundational technique, chords and musical expression.",
    photo: "piano", icon: "note",
  },
  {
    id: "guitar", key: "Guitar", family: "instruments", title: "Guitar", subtitle: "Acoustic & electric",
    short: "Acoustic and electric",
    summary: "From first chords to performance-ready playing and style.",
    photo: "guitar2", icon: "note",
  },
  {
    id: "carnatic-vocal", key: "Vocal", family: "voice", title: "Classical Music", subtitle: "Carnatic vocal",
    short: "Ragas, talas, voice culture",
    summary: "Build a strong command of ragas, talas, voice culture and expression.",
    photo: "mic", icon: "mic",
  },
  {
    id: "karaoke", key: "Karaoke", family: "voice", title: "Karaoke & Voice", subtitle: "Performance coaching",
    short: "Stage presence",
    summary: "Find your stage presence and sing with greater confidence.",
    icon: "mic",
  },
  {
    id: "tabla", key: "Tabla", family: "rhythm", title: "Tabla", subtitle: "Rhythm studies",
    short: "Timing and technique",
    summary: "Build timing, technique and a rich understanding of rhythm.",
    photo: "drums", icon: "drum",
  },
  {
    id: "dance", key: "Dance", family: "rhythm", title: "Classical Dance", subtitle: "Indian dance forms",
    short: "Indian dance forms",
    summary: "Discover movement, rhythm and classical storytelling traditions.",
    icon: "dance",
  },
];

export const coursesByFamily = (familyId) => COURSES.filter((c) => c.family === familyId);
