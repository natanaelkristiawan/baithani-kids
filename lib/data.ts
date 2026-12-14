export type SchoolClass = "Toddlers" | "Primary" | "Juniors";

export const CLASSES: SchoolClass[] = ["Toddlers", "Primary", "Juniors"];

export type Kid = {
  id: string;
  name: string;
  age: number;
  className: SchoolClass;
  avatar?: string;
  parentName: string;
};

const avatar = {
  sarah: "/avatars/sarah.svg",
  danielTeacher: "/avatars/daniel-teacher.svg",
  rinaTeacher: "/avatars/rina.svg",
  kevinTeacher: "/avatars/kevin.svg",
  budi: "/avatars/budi.svg",
  amara: "/avatars/amara.svg",
  bima: "/avatars/bima.svg",
  chloe: "/avatars/chloe.svg",
  danielKid: "/avatars/daniel-kid.svg",
  elisa: "/avatars/elisa.svg",
  fajar: "/avatars/fajar.svg",
  leo: "/avatars/leo.svg",
};

export const kids: Kid[] = [
  { id: "leo", name: "Leo Pratama", age: 6, className: "Primary", avatar: avatar.leo, parentName: "Budi Pratama" },
  { id: "amara", name: "Amara Putri", age: 4, className: "Toddlers", avatar: avatar.amara, parentName: "Rina Sari" },
  { id: "chloe", name: "Chloe Wijaya", age: 8, className: "Primary", avatar: avatar.chloe, parentName: "Hendra Wijaya" },
  { id: "elisa", name: "Elisa Kusuma", age: 5, className: "Toddlers", avatar: avatar.elisa, parentName: "Meilani Kusuma" },
  { id: "bima", name: "Bima Pratama", age: 6, className: "Primary", avatar: avatar.bima, parentName: "Dedi Pratama" },
  { id: "daniel", name: "Daniel Santoso", age: 10, className: "Juniors", avatar: avatar.danielKid, parentName: "Andi Santoso" },
  { id: "fajar", name: "Fajar Nugroho", age: 7, className: "Primary", avatar: avatar.fajar, parentName: "Joko Nugroho" },
];

export function kidById(id: string) {
  return kids.find((kid) => kid.id === id)!;
}

export const attendanceRoster = ["amara", "bima", "chloe", "daniel", "elisa", "fajar"];

export const initiallyPresent = ["amara", "bima", "daniel", "elisa"];

export const images = {
  sarah: avatar.sarah,
  budi: avatar.budi,
};

export type Lesson = {
  slug: string;
  title: string;
  reference: string;
  verse: string;
  date: string;
  tag: string;
  month: string;
  day: string;
  pastel: string;
  theme?: string;
  summary: string[];
  memoryVerse: string;
  memoryRef: string;
  attachment?: { name: string; size: string };
};

export const lessons: Lesson[] = [
  {
    slug: "good-samaritan",
    title: "The Good Samaritan",
    reference: "Luke 10:25–37",
    verse: "Luke 10",
    date: "Sun, 7 Dec",
    tag: "All Classes",
    month: "DEC",
    day: "7",
    pastel: "bg-pastel-coral",
    theme: "Kindness",
    summary: [
      "A traveler was hurt on the road, and two people walked past him. A Samaritan stopped, bandaged his wounds, and paid for his care. Kindness is loving the person in front of us, even when it costs us something.",
      "Parents can ask their child this week: \"Who can you help this week, even if it is inconvenient?\"",
    ],
    memoryVerse: "\"Love your neighbor as yourself.\" — Leviticus 19:18",
    memoryRef: "Leviticus 19:18",
    attachment: { name: "Coloring & Activity Sheet.pdf", size: "1.1 MB" },
  },
  {
    slug: "david-and-goliath",
    title: "David and Goliath",
    reference: "1 Samuel 17:1–50",
    verse: "1 Samuel 17",
    date: "Sun, 14 Dec",
    tag: "All Classes",
    month: "NOV",
    day: "30",
    pastel: "bg-pastel-purple",
    theme: "Courage",
    summary: [
      "Even though David was the youngest and smallest shepherd boy, he trusted God completely when facing the giant Goliath. Courage does not come from how big we are, but from knowing God is always with us.",
      "Parents can ask their child this week: \"What is one big thing you can pray about and trust God to help you with?\"",
    ],
    memoryVerse:
      "\"The Lord is my strength and my shield; my heart trusts in Him.\" — Psalm 28:7",
    memoryRef: "Psalm 28:7",
    attachment: { name: "Coloring & Activity Sheet.pdf", size: "1.2 MB" },
  },
  {
    slug: "birth-of-jesus",
    title: "The Birth of Jesus",
    reference: "Luke 2:1–20",
    verse: "Luke 2",
    date: "Sun, 21 Dec",
    tag: "Primary & Toddlers",
    month: "DEC",
    day: "21",
    pastel: "bg-pastel-mint",
    theme: "Joy",
    summary: [
      "Jesus was born in a stable, and the angels announced good news to shepherds in the fields. God keeps His promises, and the birth of Jesus is the best gift we celebrate at Christmas.",
      "Parents can ask their child this week: \"What makes you happy about Jesus?\"",
    ],
    memoryVerse:
      "\"Today in the town of David a Savior has been born to you; he is the Messiah, the Lord.\" — Luke 2:11",
    memoryRef: "Luke 2:11",
  },
  {
    slug: "daniel-lions-den",
    title: "Daniel & the Lions' Den",
    reference: "Daniel 6",
    verse: "Daniel 6",
    date: "Sun, 23 Nov",
    tag: "Juniors",
    month: "NOV",
    day: "23",
    pastel: "bg-pastel-yellow",
    theme: "Courage",
    summary: [
      "Daniel kept praying to God even when it was against the law. He was thrown into the lions' den, but God protected him all night long. Staying faithful is worth it.",
      "Parents can ask their child this week: \"What helps you keep doing the right thing when it is hard?\"",
    ],
    memoryVerse:
      "\"The Lord is my strength and my shield; my heart trusts in Him.\" — Psalm 28:7",
    memoryRef: "Psalm 28:7",
  },
];

export const featuredLesson: Lesson = {
  slug: "noahs-ark",
  title: "Noah's Ark",
  reference: "Genesis 6–9",
  verse: "Genesis 6–9",
  date: "Sun, 14 Dec",
  tag: "All Classes",
  month: "DEC",
  day: "14",
  pastel: "bg-pastel-yellow",
  theme: "Obedience",
  summary: [
    "God told Noah to build an ark, and Noah obeyed even though he had never seen rain. God took care of Noah, his family, and every animal on the boat.",
    "Parents can ask their child this week: \"What is one big thing you can pray about and trust God to help you with?\"",
  ],
  memoryVerse: "\"Noah did everything just as God commanded him.\" — Genesis 6:22",
  memoryRef: "Genesis 6:22",
  attachment: { name: "Coloring & Activity Sheet.pdf", size: "1.0 MB" },
};

export function lessonBySlug(slug: string) {
  return [featuredLesson, ...lessons].find((lesson) => lesson.slug === slug);
}

export type Teacher = {
  id: string;
  name: string;
  className: SchoolClass;
  avatar?: string;
  pastel: string;
  onDuty: boolean;
};

export const teachers: Teacher[] = [
  {
    id: "sarah",
    name: "Kak Sarah",
    className: "Toddlers",
    avatar: avatar.sarah,
    pastel: "bg-pastel-purple",
    onDuty: true,
  },
  {
    id: "daniel",
    name: "Kak Daniel",
    className: "Primary",
    avatar: avatar.danielTeacher,
    pastel: "bg-pastel-coral",
    onDuty: true,
  },
  {
    id: "rina",
    name: "Kak Rina",
    className: "Toddlers",
    avatar: avatar.rinaTeacher,
    pastel: "bg-pastel-purple",
    onDuty: false,
  },
  {
    id: "kevin",
    name: "Kak Kevin",
    className: "Juniors",
    avatar: avatar.kevinTeacher,
    pastel: "bg-pastel-coral",
    onDuty: false,
  },
];

export type Event = {
  id: string;
  title: string;
  month: string;
  day: string;
  when: string;
  tag: string;
  pastel: string;
  description?: string;
  location?: string;
  timeLabel?: string;
};

export const featuredEvent: Event = {
  id: "christmas",
  title: "Christmas Kids Celebration",
  month: "DEC",
  day: "21",
  when: "Sun, 21 Dec • 09:00 AM • Main Hall",
  tag: "Ages 3–12 • Free Entry",
  pastel: "bg-pastel-yellow",
  description:
    "A morning of songs, games, and the Christmas story for kids ages 3–12. Bring your friends and celebrate together.",
  location: "Main Hall",
  timeLabel: "09:00 AM",
};

export const events: Event[] = [
  {
    id: "choir",
    title: "Kids Choir Rehearsal",
    month: "DEC",
    day: "18",
    when: "Thu • 04:00 PM • Music Room",
    tag: "Primary & Juniors",
    pastel: "bg-pastel-purple",
    description:
      "Kids choir practice for the Christmas service, open to Primary and Juniors.",
    location: "Music Room",
    timeLabel: "04:00 PM",
  },
  {
    id: "new-year",
    title: "New Year Blessing Sunday",
    month: "JAN",
    day: "4",
    when: "Sun • 09:00 AM • Kids Hall",
    tag: "All Classes",
    pastel: "bg-pastel-mint",
    description: "Start the year with a short blessing service for kids and parents.",
    location: "Kids Hall",
    timeLabel: "09:00 AM",
  },
  {
    id: "meetup",
    title: "Parents & Teachers Coffee",
    month: "JAN",
    day: "11",
    when: "Sun • 10:45 AM • Fellowship Lounge",
    tag: "Parents Welcome",
    pastel: "bg-pastel-coral",
    description: "Parents and teachers catch up over coffee while the kids play.",
    location: "Fellowship Lounge",
    timeLabel: "10:45 AM",
  },
];

export const parentKidIds = ["amara", "leo"];

export const parentReport = {
  present: 4,
  total: 4,
  sundays: ["Nov 23", "Nov 30", "Dec 7", "Dec 14"],
};

export const homeAttendance = { present: 24, total: 30 };

export const attendanceBase = 20;
