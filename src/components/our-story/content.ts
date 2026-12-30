export const STORY_HERO = {
  eyebrow: "Our Story",
  titleStart: "The dream was never ",
  titleEmphasis: "just the blooms.",
  subtitle:
    "A story of family, heritage and a little piece of the Mediterranean in the hills of Connecticut.",
  image: "/images/our-story/story-hero-barn.jpg",
  alt: "Gabby and Joe standing on the lawn in front of the red vineyard barn and deck at Lost Acres",
} as const;

export const STORY_SECTIONS = [
  {
    id: "meet-the-family",
    background: "bg-surface-container border-b border-outline-variant",
    eyebrow: "Meet the Family Behind Lost Acres",
    eyebrowClass: "text-secondary",
    titleStart: "We\u2019re ",
    titleEmphasis: "Gabby & Joe.",
    paragraphs: [
      "We\u2019re husband and wife, parents to four wonderful children, and the family behind Lost Acres Vineyard + Mercato.",
      "With Italian roots on Gabby\u2019s side and Greek roots on Joe\u2019s, so much of what we love about life is inspired by our Mediterranean heritage. Good food, good wine, long conversations around the table and the belief that some of life\u2019s most meaningful moments happen when we slow down and spend time together.",
      "It\u2019s that same sentiment that we hope you\u2019ll experience every time you visit Lost Acres.",
    ],
    textClass: "text-on-surface",
    image: {
      src: "/images/our-story/family-portrait.jpg",
      alt: "Gabby and Joe smiling with their children in a family portrait",
      aspect: "3/2",
      captionLeft: "The Family Behind Lost Acres",
      captionRight: "North Granby, CT",
    },
    imageSide: "left",
  },
  {
    id: "where-it-began",
    background: "bg-surface",
    eyebrow: "Blooms of Lost Acres",
    eyebrowClass: "text-secondary",
    titleStart: "It started with a ",
    titleEmphasis: "little flower farm.",
    paragraphs: [
      "What began as Gabby\u2019s passion for growing beautiful, seasonal blooms blossomed into something far greater than we could have imagined.",
      "Through Pick-Your-Own experiences, seasonal bloom subscriptions and countless afternoons spent in the fields, Blooms of Lost Acres became a place for people to connect with nature, celebrate life\u2019s little moments and create memories together.",
      "Over the years, this little flower farm has brought some truly wonderful people into our lives. It has also reminded us just how special it is to create a place where people genuinely love to spend their time.",
      "And somewhere along the way, the dream began to grow.",
    ],
    textClass: "text-on-surface-variant",
    image: {
      src: "/images/our-story/dahlia-harvest.webp",
      alt: "A fresh bouquet of dahlias held in the field during golden hour",
      aspect: "3/4",
      mobileAspect: "4/5",
      captionLeft: "Seasonal Harvest \u00b7 Dahlias",
      captionRight: "Blooms of Lost Acres",
    },
    imageSide: "right",
    cta: {
      label: "Explore the Flower Farm",
      href: "/flower-farm",
      variant: "secondary",
      withArrow: true,
    },
  },
  {
    id: "new-chapter",
    background: "bg-surface-container border-y border-outline-variant",
    eyebrow: "From Blooms to Vines",
    eyebrowClass: "text-secondary",
    titleStart: "One property. One story. ",
    titleEmphasis: "One Lost Acres.",
    paragraphs: [
      "In 2027, our family begins an exciting new chapter as we bring Blooms of Lost Acres and Lost Acres Vineyard together under one name: Lost Acres Vineyard + Mercato.",
      "Our vision is to honor the history and community that have been cultivated at the vineyard while introducing a little more of ourselves, our heritage and the things we love.",
      "Alongside the vineyard and flower farm, our Mediterranean-inspired Mercato will offer a thoughtfully curated selection of specialty foods, artisan goods and provisions, bringing a little taste of our Italian and Greek roots to North Granby.",
      "Two experiences, brought together by a shared love of hospitality, connection and life\u2019s simple pleasures.",
    ],
    textClass: "text-on-surface",
    image: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9179-iVLmAfzP6UoGmNO5jyX3er6vFyOEaC.jpg",
      alt: "Four family members standing together among oak wine barrels in the Lost Acres cellar",
      aspect: "3/2",
      unoptimized: true,
      captionLeft: "Family & Heritage \u00b7 The Cellar",
      captionRight: "Lost Acres Vineyard",
    },
    imageSide: "left",
    cta: {
      label: "Discover Vineyard + Mercato",
      href: "/#vineyard-mercato",
      variant: "primary",
      withArrow: false,
    },
  },
] as const;

export const STORY_VISION = {
  eyebrow: "Our Vision",
  titleStart: "An invitation to ",
  titleEmphasis: "slow down",
  titleEnd: " and savor.",
  paragraphs: [
    "We want Lost Acres to be the kind of place you find yourself returning to throughout the seasons.",
    "A place to meet a friend for a glass of wine, discover something delicious to bring home, wander through fields of seasonal blooms or simply enjoy an afternoon without anywhere else you need to be.",
    "More than anything, we hope Lost Acres becomes a little part of your own story, too.",
    "We\u2019re so grateful to share this next chapter with you, and we can\u2019t wait to welcome you.",
  ],
  signoff: "With love, Gabby & Joe",
  cta: { label: "Plan Your Visit", href: "/#plan-your-visit" },
} as const;
