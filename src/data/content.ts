const photography = `${import.meta.env.BASE_URL}photography/`;

export const profile = {
  name: "Kailash Moorthy",
  location: "Pudukkottai, Tamil Nadu",
  email: "kailashmoorthy11@gmail.com",
  phone: "+91 8270303227",
  phoneHref: "tel:+918270303227",
  yearsOfExperience: "7+",
  portfolioUrl: "",
  heroImage: `${photography}forest-couple.jpg`,
  heroImageSmall: `${photography}forest-couple-mobile.jpg`,
};

export const galleryCategories = ["All work", "Couples", "Portraits", "Interiors"] as const;

export const photographs = [
  {
    title: "An evening together",
    category: "Couples",
    image: `${photography}evening-couple.jpg`,
    alt: "A couple leaning together against an amber-lit stone wall",
    width: 1500,
    height: 1000,
    position: "56% 28%",
  },
  {
    title: "Along the shore",
    category: "Portraits",
    image: `${photography}coastal-portrait.jpg`,
    alt: "A woman in a black dress walking beside the sea",
    width: 853,
    height: 1280,
    position: "50% 34%",
  },
  {
    title: "Against the light",
    category: "Portraits",
    image: `${photography}lakeside-silhouette.jpg`,
    alt: "A lakeside silhouette with reflected light and birds overhead",
    width: 853,
    height: 1280,
    position: "50% 51%",
  },
  {
    title: "Warm and cool",
    category: "Interiors",
    image: `${photography}living-room.jpg`,
    alt: "A living room with wooden seating, a curved arch and a reflective floor",
    width: 1500,
    height: 1000,
    position: "50% 58%",
  },
  {
    title: "Rooftop together",
    category: "Couples",
    image: `${photography}rooftop-couple.jpg`,
    alt: "A smiling couple in pink and purple with hills behind them",
    width: 1500,
    height: 1000,
    position: "35% 33%",
  },
  {
    title: "Teal and amber",
    category: "Interiors",
    image: `${photography}teal-kitchen.jpg`,
    alt: "A teal kitchen with warm lighting beneath the cabinets",
    width: 1500,
    height: 1000,
    position: "52% 52%",
  },
];

export const experiences = [
  {
    title: "Photographer & Videographer",
    team: "Creative projects",
    description: "Photograph weddings, pre-wedding sessions, portraits and modeling shoots. Contribute camera work and framing to short films, adapting to the location, available light and creative direction.",
  },
  {
    title: "Live Streaming Videographer & Video Switcher",
    team: "Dhil Sports · YouTube",
    description: "Operate cameras and follow live play, select shots with the production team and switch between feeds to keep coverage continuous throughout a broadcast.",
  },
];

export const skills = [
  "Camera operation",
  "Composition & framing",
  "Lighting & exposure",
  "Visual storytelling",
  "Live sports coverage",
  "Real-time video switching",
];
