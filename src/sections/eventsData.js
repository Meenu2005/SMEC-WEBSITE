
export const categories = [
  {
    id: "e-games",
    title: "E-Games",
    count: 9,
    tagline: "Enter the arena.",
    description:
      "Competitive gaming, quick reflexes and head-to-head battles.",
    events: [
      ["CS 2", 3000],
      ["CS 1.6", 2500],
      ["FIFA", 1000],
      ["Free Fire", 2000],
      ["NFS", 1000],
      ["PUBG", 3000],
      ["Tekken 8", 1000],
      ["Valorant", 3000],
      ["WWE", 1000],
    ],
  },

  {
    id: "geeks",
    title: "Geeks",
    count: 16,
    tagline: "Build. Create. Innovate.",
    description:
      "A space for coders, designers, problem-solvers and makers.",
    events: [
      ["Circuit Designing", 500],
      ["Code in Dark", 500],
      ["CTF", 500],
      ["Game Development", 500],
      ["Hackathon", 500],
      ["Logo Designing", 500],
      ["Mobile App Development", 500],
      ["Network Designing", 500],
      ["Pitch Deck", 500],
      ["Prompt Engineering", 500],
      ["Robo Soccer", 1000],
      ["Speed Debugging", 500],
      ["Speed Programming", 500],
      ["UI/UX Designing", 500],
      ["Web Development", 500],
      ["Young Talent Hunt", 500],
    ],
  },

  {
    id: "general-games",
    title: "General Games",
    count: 15,
    tagline: "Play beyond the screen.",
    description:
      "Mind games, physical challenges and creative competitions.",
    events: [
      ["Arm Wrestling", 500],
      ["Brain Games", 500],
      ["Badminton", 1000],
      ["Chess", 500],
      ["Creative Writing", 500],
      ["Deadlift", 500],
      ["Futsal", 3000],
      ["Human Ludo", 1000],
      ["Strike Aura", 500],
      ["Scrabble", 500],
      ["Sequence", 500],
      ["Sketching", 500],
      ["Table Tennis", 500],
      ["Treasure Hunt", 2000],
      ["Tug of War", 2000],
    ],
  },
];

export const ticketPrice = 500;

export const fee = (n) =>
  `Rs. ${n.toLocaleString("en-PK")}`;
