export const VINEYARD_HERO = {
  eyebrow: "Vineyard + Mercato",
  titleStart: "A little taste of the ",
  titleEmphasis: "Mediterranean.",
  subtitle:
    "Discover good wine, thoughtfully curated provisions and the simple pleasure of time spent together in the rolling hills of North Granby, Connecticut.",
  image: "/images/vineyard-mercato/vineyard-hero-couple.webp",
  alt: "A smiling couple holding glasses of white wine among the vineyard rows at Lost Acres",
} as const;

export const VINEYARD_INTRO = {
  eyebrow: "The Vineyard",
  titleStart: "Good wine. Good company. ",
  titleEmphasis: "No hurry.",
  paragraphs: [
    "There\u2019s something special about an afternoon spent at the vineyard. The changing seasons, the beauty of the surrounding landscape and a glass of wine shared with someone you love.",
    "Whether you\u2019re discovering Lost Acres for the first time or returning to a familiar favorite, we invite you to settle in, explore our wines and enjoy a little time away from the everyday.",
  ],
  offerings: [
    {
      icon: "wine",
      title: "Wine Offerings",
      description:
        "Handcrafted New England estate whites, crisp dry ros\u00e9s, and approachable small-batch reds made on-site\u2014each poured to reflect the character of our North Granby hillside.",
    },
    {
      icon: "glass",
      title: "Tasting Experiences",
      description:
        "Enjoy guided tasting flights, wine by the glass on our stone patio, or select favorite bottles to take home. Walk-in guests are welcome throughout weekend hours.",
    },
  ],
  cta: { label: "Explore Our Wines", href: "#wine-offerings" },
} as const;

export const MERCATO = {
  eyebrow: "The Mercato",
  titleStart: "From our heritage ",
  titleEmphasis: "to your table.",
  paragraphs: [
    "Inspired by our Italian and Greek roots, the Mercato brings a little of the Mediterranean to the Connecticut countryside.",
    "Discover a thoughtfully curated collection of specialty foods, artisan goods and provisions inspired by the way we love to eat, gather and live.",
    "From beautiful olive oils and artisan cheeses to cured meats and little treasures for your home, our Mercato is an invitation to discover something new, rediscover a familiar favorite or bring a little taste of Lost Acres home with you.",
  ],
  image: "/images/vineyard-mercato/mercato-shelves.png",
  imageAlt:
    "Mediterranean-inspired Mercato shelves with olive oils, artisan cheeses, cured meats, and ceramic jars",
  categories: [
    { icon: "olive", label: "Specialty olive oils" },
    { icon: "provisions", label: "Mediterranean provisions" },
    { icon: "cheese", label: "Artisan cheeses and cured meats" },
    { icon: "bread", label: "Curated specialty foods" },
    { icon: "market", label: "Local and artisan goods" },
    { icon: "gift", label: "Thoughtful gifts and keepsakes" },
  ],
} as const;

export const FOOD_AND_WINE = {
  eyebrow: "Sip & Savor",
  titleStart: "The good things in life are ",
  titleEmphasis: "meant to be shared.",
  paragraphs: [
    "In Mediterranean culture, gathering around the table is about so much more than what\u2019s being served. It\u2019s about connection, conversation and making time for one another.",
    "We hope to bring a little of that tradition to Lost Acres through delicious food, beautiful wines and thoughtfully selected pairings that invite you to settle in and savor the moment.",
  ],
  label: "Food & Beverage Offerings",
  offering:
    "Artisan cheese & charcuterie boards, Mediterranean small plates, crusty bread, olives, and refreshing non-alcoholic spritzes\u2014enjoyed indoors or out on the vineyard lawn.",
  image: "/images/our-story/mercato-table.png",
  imageAlt:
    "Shared Mediterranean table with wine glasses, cheeses, olives, and bread in warm sunlight",
  cta: { label: "Explore Our Menu", href: "#food-menu" },
} as const;

export const FLOWER_FARM = {
  eyebrow: "The Flower Farm",
  titleStart: "Where the ",
  titleEmphasis: "blooms",
  titleEnd: " meet the vines.",
  description:
    "Just beyond the vineyard, another little piece of our story awaits. Explore our seasonal Pick-Your-Own tulip and dahlia fields, discover our locally grown blooms and experience the beauty of the changing seasons at our flower farm.",
  signoff: "Two experiences. One beautiful place to spend the day.",
  cta: { label: "Explore the Flower Farm", href: "/flower-farm" },
  images: [
  {
  src: "/images/flower-farm/dahlia-bouquet.jpeg",
  alt: "A hand holding a bouquet of freshly cut dahlias wrapped in kraft paper against a barn wood wall",
  objectPosition: "50% 45%",
  sizes: "(min-width: 768px) 34vw, 100vw",
  },
  {
  src: "/images/flower-farm/tulip-beds.jpeg",
  alt: "Raised beds of colorful tulips at the Lost Acres Flower Farm with the vineyard and red barn behind",
  objectPosition: "58% 50%",
  sizes: "(min-width: 768px) 76vw, 225vw",
  },
  {
  src: "/images/flower-farm/tulip-bouquet.jpeg",
  alt: "Hands holding a bunch of pink and coral tulips with their bulbs still attached",
  objectPosition: "50% 40%",
  sizes: "(min-width: 768px) 42vw, 125vw",
  },
  ],
  } as const;

export const VISIT = {
  titleStart: "We\u2019ll save you a little time ",
  titleEmphasis: "to unwind.",
  description:
    "Whether you\u2019re stopping in for a glass of wine, browsing the Mercato or spending an afternoon with friends, we look forward to welcoming you to Lost Acres.",
  hoursLabel: "Vineyard + Mercato Hours",
  hours: ["Friday & Saturday: 12:00 PM \u2013 6:00 PM", "Sunday: 12:00 PM \u2013 5:00 PM"],
  locationLabel: "Location",
  address: "80 Lost Acres Road, North Granby, CT 06060",
  contact: "860.324.9481 \u00b7 On-site parking",
  reservationsLabel: "Reservations",
  reservations: "Walk-ins Welcome",
  reservationsDetails: "Groups of 6+ or private tastings invited to call ahead",
  cta: { label: "Plan Your Visit", href: "/#plan-your-visit" },
} as const;
