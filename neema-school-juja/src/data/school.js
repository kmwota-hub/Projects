export const school = {
  name: "Neema School Juja",
  tagline: "Nurturing Potential. Building Character. Inspiring Excellence.",
  phoneDisplay: "0706 428 583",
  phoneInternational: "254706428583",
  email: "neemschooljuja@gmail.com",
  location: "Highpoint Juja – Upendo Estate",
  mapQuery: "Highpoint Juja Upendo Estate, Juja, Kenya",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  youtube: "https://www.youtube.com/"
};

export const levels = ["Playgroup", "Pre-Primary 1 (PP1)", "Pre-Primary 2 (PP2)", "Grade 1 to Grade 7"];

export const values = [
  ["Faith in God", "A spiritual foundation that encourages a personal relationship with God."],
  ["Integrity", "Doing what is right with honesty and responsibility."],
  ["Respect", "Valuing ourselves, others and our community."],
  ["Love", "Creating a caring and supportive learning environment."],
  ["Character", "Developing discipline, confidence and good citizenship."],
  ["Hard work", "Encouraging commitment, curiosity and perseverance."]
];

export const activities = [
  { title: "Swimming", image: "/images/activity-swimming-illustrative.jpg", desc: "Building confidence, fitness and water awareness." },
  { title: "Dance & Ballet", image: "/images/activity-dance-illustrative.jpg", desc: "Encouraging expression, rhythm and creativity." },
  { title: "Coding & Technology", image: "/images/activity-coding-illustrative.jpg", desc: "Introducing learners to creative problem-solving." },
  { title: "Football & Sports", image: "/images/campus-illustrative.jpg", desc: "Promoting teamwork, discipline and active living." }
];

export const whatsappLink = (message) =>
  `https://wa.me/${school.phoneInternational}?text=${encodeURIComponent(message)}`;
