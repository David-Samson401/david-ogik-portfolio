import type { EarlierProject, Project } from "@/types/project";

/** Projects with a case study, in the order they are shown. */
export const projects: Project[] = [
  {
    id: "sixfold",
    name: "Sixfold",
    kind: "3D restaurant site",
    summary:
      "A concept site for a burger restaurant. The burger bursts open, comes apart layer by layer as you scroll, and ends up packed in a box with an iced coffee.",
    year: 2026,
    role: "Design, 3D models and code",
    stack: ["React", "Three.js", "GSAP", "Blender", "Vite"],
    image: {
      src: "/images/sixfold/site.webp",
      alt: "The Sixfold home page, with a 3D burger bursting open next to the heading The six-layer burger",
      width: 1372,
      height: 858,
    },
    codeUrl: "https://github.com/David-Samson401/sixfold-burger",
    liveUrl: "https://sixfold-burger.vercel.app/",
    sections: [
      {
        heading: "Scrolling is the animation",
        text: [
          "Each piece of the burger gets its position from one function that takes the scroll position and returns where that piece should be. Nothing depends on what happened before, so scrolling back up is an exact rewind, and jumping to the middle of the page always looks right.",
          "The same function works out the layout for phones and wide screens, because it measures the visible space first.",
        ],
      },
      {
        heading: "Modelled from scripts",
        text: [
          "The burger, the cup and the box are built in Blender by Python scripts kept in the repository. Changing the food means changing a script and running it again, and the models are compressed before they reach the browser.",
        ],
      },
      {
        heading: "It still works without 3D",
        text: [
          "Some browsers block 3D. Those visitors get a flat version that plays the same movements with pictures taken from the real models. Anyone who has asked their device for less motion sees a still picture for each layer instead.",
          "Sixfold isn't a real restaurant: the menu, prices and hours are made up, and the booking form doesn't send anything.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/sixfold/box.webp",
        alt: "The burger and an iced coffee packed in a black Sixfold box",
        width: 1000,
        height: 1000,
        caption: "The last scene: the burger and the coffee drop into the box.",
      },
    ],
  },
  {
    id: "nyumba-find",
    name: "NyumbaFind",
    kind: "Rental listings for Kenya",
    summary:
      "Landlords post homes and tenants search, compare and message them directly, without a broker in between. Every listing says how reliable the water is.",
    year: 2026,
    role: "Sole developer",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Leaflet"],
    image: {
      src: "/images/projects/nyumba-find/home.webp",
      alt: "The NyumbaFind home page with a search box, filters and four rental listings",
      width: 1372,
      height: 858,
    },
    liveUrl: "https://nyumba-find.vercel.app",
    sections: [
      {
        heading: "Built around how people rent here",
        text: [
          "Water is one of the first things a tenant in Kenya asks about, so it is a required part of each listing and a filter of its own: constant, on a schedule, or none. Bedsitters are a size you can search for, and prices are in the ranges people actually look in.",
          "Tenants contact landlords inside the site. A listing marked as rented disappears from search at once.",
        ],
      },
      {
        heading: "Rules live in the database",
        text: [
          "Row Level Security in Postgres decides who can read and change what. A landlord can edit only their own listings, and only the two people in a conversation can read it, even if someone skips the interface and calls the API directly.",
        ],
      },
      {
        heading: "Search that keeps its place",
        text: [
          "Results load in pages from the last listing you saw rather than by page number, so new listings arriving while you scroll don't cause repeats or gaps. The map loads only in the browser and groups nearby homes until you zoom in.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/nyumba-find/map.webp",
        alt: "A map of western and central Kenya with listing counts at Kisumu, Nairobi and Juja",
        width: 1372,
        height: 858,
        caption: "Map view: nearby listings are grouped until you zoom in.",
      },
    ],
  },
  {
    id: "flight-search",
    name: "SpotterFlights",
    kind: "Flight search engine",
    summary:
      "Search a route, then narrow the results by price, stops, time and airline. The price chart shows how each airline compares.",
    year: 2026,
    role: "Sole developer",
    stack: ["React", "Tailwind CSS", "Recharts", "Vite"],
    image: {
      src: "/images/projects/flight-search/search.webp",
      alt: "SpotterFlights showing a Nairobi to London search with a price comparison chart",
      width: 1440,
      height: 900,
    },
    codeUrl: "https://github.com/David-Samson401/flight-search-engine",
    liveUrl: "https://flight-search-engine-sandy.vercel.app/",
    liveLabel: "Open the demo",
    sections: [
      {
        heading: "One search, then everything is instant",
        text: [
          "A search fetches the offers once. Filtering and sorting then happen in the browser, so results change as soon as you move the price slider or tick an airline.",
        ],
      },
      {
        heading: "When the data source closed",
        text: [
          "The app was built on the Amadeus flight API, including its OAuth2 sign-in and token caching. Amadeus closed its self-service API in July 2026, and searches stopped working.",
          "Offers were already turned into the app's own format in one place, so I replaced the source without touching the interface. The demo now uses sample flights in the same format, says so on the page, and needs no API keys.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/flight-search/results.webp",
        alt: "A list of sample flights from Nairobi to London, cheapest first",
        width: 1440,
        height: 900,
        caption: "Results with sample flights, cheapest first.",
      },
    ],
  },
  {
    id: "aurelia-farms",
    name: "Aurelia Farms",
    kind: "Landing page",
    summary:
      "A one-page site for a heritage poultry estate, with a hero that switches between three lighting states and a panel of animated farm readings.",
    year: 2026,
    role: "Sole developer",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Radix UI"],
    image: {
      src: "/images/projects/aurelia/hero.jpg",
      alt: "The Aurelia Farms hero: a hen on grass behind the heading The craft of heritage poultry, reclaimed by nature",
      width: 1909,
      height: 1163,
    },
    codeUrl: "https://github.com/David-Samson401/aurelia-farms",
    sections: [
      {
        heading: "Three moods, one hero",
        text: [
          "Visitors can switch the hero between Pasture, NDVI and Golden. Each state changes the picture, the overlay, the figures and the small chart together.",
        ],
      },
      {
        heading: "Motion people can turn off",
        text: [
          "Reveals, counters and scroll movement come from one small set of shared components. They check the visitor's reduced-motion setting, so nobody has to sit through an animation they asked not to see.",
        ],
      },
    ],
  },
  {
    id: "devents",
    name: "DevEvents",
    kind: "Event listings for developers",
    summary:
      "Find conferences, meetups and hackathons, read the agenda, and book a place with your email. Organisers can add their own events.",
    year: 2025,
    role: "Sole developer",
    stack: ["Next.js", "TypeScript", "MongoDB", "Cloudinary", "Tailwind CSS"],
    image: {
      src: "/images/projects/devents/hero.png",
      alt: "The DevEvents home page with the heading Discover Developer Events You Can't Miss",
      width: 1337,
      height: 633,
    },
    codeUrl: "https://github.com/David-Samson401/DevEvents",
    liveUrl: "https://next-crash-project-m6f5.vercel.app/",
    sections: [
      {
        heading: "From form to event page",
        text: [
          "An organiser fills in one form with a picture. The picture goes to Cloudinary, the details go to MongoDB, and the event gets a readable address made from its title, with a check that no two events share one.",
        ],
      },
      {
        heading: "Booking without an account",
        text: [
          "Booking a place takes an email address and nothing else. It runs as a server action, so there is no separate booking endpoint to maintain.",
        ],
      },
    ],
  },
];

/** Early practice projects: linked, without a case study. */
export const earlierProjects: EarlierProject[] = [
  {
    name: "Amazon shop in plain JavaScript",
    summary: "Products, a cart that survives a refresh, and order totals. No framework.",
    codeUrl: "https://github.com/David-Samson401/Javascript-Amazon-Project",
    liveUrl: "https://javascript-amazon-project-orcin.vercel.app/",
  },
  {
    name: "Amazon home page in HTML and CSS",
    summary: "A layout exercise with Flexbox and Grid. No JavaScript.",
    codeUrl: "https://github.com/David-Samson401/Amazon.com-HTML-CSS-Project",
    liveUrl: "https://amazon-com-html-css-project.vercel.app/",
  },
];
