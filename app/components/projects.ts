export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  demoUrl: string;
  previewVideo?: string;
};

export const projects: Project[] = [
  {
    id: "jordan",
    title: "Jordan & Jordan",
    category: "Property Services",
    description: "A welcoming digital home for residential and commercial property services.",
    thumbnail: "/demos/jordan/Images/deck1.jpg",
    demoUrl: "/demos/jordan/index.html",
  },
  {
    id: "wyze",
    title: "Wyze Guyz Tattoo",
    category: "Tattoo Studio",
    description: "Bold studio branding, artist work, and booking information.",
    thumbnail: "/demos/wyze/assets/logo.jpg",
    demoUrl: "/demos/wyze/index.html",
    previewVideo: "/demos/wyze/assets/dope/welder.mp4",
  },
  {
    id: "books",
    title: "A Million Books",
    category: "Book Community",
    description: "A reader-focused library and discovery experience for book lovers.",
    thumbnail: "/demos/books/images/Library2.jpg",
    demoUrl: "/demos/books/index.html",
  },
  {
    id: "beans-place",
    title: "The Beans Place",
    category: "Coffee",
    description: "A warm storefront for specialty coffee, origins, and brewing essentials.",
    thumbnail: "/demos/beans-place/thumbnail.webp",
    demoUrl: "/demos/beans-place/index.html",
  },
  {
    id: "fitness",
    title: "Into the Breach",
    category: "Fitness",
    description: "A focused fitness experience for training, coaching, and progress.",
    thumbnail: "/demos/fitness/fitness-card.jpg",
    demoUrl: "/demos/fitness/index.html",
  },
  {
    id: "barbershop",
    title: "The Art of Self-Care",
    category: "Barbershop",
    description: "A relaxed, polished presentation for barbershop and grooming services.",
    thumbnail: "/demos/barbershop/Assets/Images/hero.jpg",
    demoUrl: "/demos/barbershop/index.html",
  },
  {
    id: "oni",
    title: "Austin Oni Paintball",
    category: "Sports & Recreation",
    description: "An energetic home for paintball sessions, events, and group bookings.",
    thumbnail: "/demos/oni/assets/carousell1.jpg",
    demoUrl: "/demos/oni/index.html",
  },
  {
    id: "giving-tree",
    title: "3-7FA Giving Tree",
    category: "Community",
    description: "A community giving initiative centered on connection and support.",
    thumbnail: "/demos/giving-tree/Assets/3-7fa-insignia.png",
    demoUrl: "/demos/giving-tree/index.html",
  },
];
