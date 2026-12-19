/** The eight courses, grouped into three families. Copy comes from the original /courses page. */
export const FAMILIES = [
  { id: "instruments", title: "Instruments", icon: "note" },
  { id: "voice", title: "Voice", icon: "mic" },
  { id: "rhythm", title: "Rhythm and dance", icon: "drum" },
];

export const COURSES = [
  {
    id: "violin", family: "instruments", title: "Violin", subtitle: "Eastern violin",
    short: "Bowing, gamakas, Indian violin",
    summary: "Learn bowing, gamakas and the expressive language of Indian violin.",
    photo: "violin", icon: "note",
  },
  {
    id: "flute", family: "instruments", title: "Flute", subtitle: "Carnatic and Hindustani",
    short: "Carnatic and Hindustani",
    summary: "Develop breath control, fingering and melodic confidence.",
    icon: "flute",
  },
  {
    id: "keyboard", family: "instruments", title: "Keyboard and piano", subtitle: "Western and contemporary",
    short: "Technique and chords",
    summary: "Explore foundational technique, chords and musical expression.",
    photo: "piano", icon: "note",
  },
  {
    id: "guitar", family: "instruments", title: "Guitar", subtitle: "Acoustic and electric",
    short: "Acoustic and electric",
    summary: "From first chords to performance-ready playing and style.",
    photo: "guitar2", icon: "note",
  },
  {
    id: "carnatic-vocal", family: "voice", title: "Carnatic vocal", subtitle: "Classical music",
    short: "Ragas, talas, voice culture",
    summary: "Build a strong command of ragas, talas, voice culture and expression.",
    photo: "mic", icon: "mic",
  },
  {
    id: "karaoke", family: "voice", title: "Karaoke and voice", subtitle: "Performance coaching",
    short: "Stage presence",
    summary: "Find your stage presence and sing with greater confidence.",
    icon: "mic",
  },
  {
    id: "tabla", family: "rhythm", title: "Tabla", subtitle: "Rhythm studies",
    short: "Timing and technique",
    summary: "Build timing, technique and a rich understanding of rhythm.",
    photo: "drums", icon: "drum",
  },
  {
    id: "dance", family: "rhythm", title: "Classical dance", subtitle: "Indian dance forms",
    short: "Indian dance forms",
    summary: "Discover movement, rhythm and classical storytelling traditions.",
    icon: "dance",
  },
];

export const coursesByFamily = (familyId) => COURSES.filter((c) => c.family === familyId);
