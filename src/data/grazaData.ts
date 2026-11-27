export type ProductId = 'drizzle' | 'sizzle' | 'frizzle' | 'trio' | 'chips';

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  badge: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  productId: ProductId;
}

export interface PromoSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  cta: string;
  bgColor: string;
  bgClass: string;
  image: string;
  imageAlt: string;
  productId: ProductId;
}

export interface Product {
  id: ProductId;
  tag: string;
  price: number;
  badge: string;
  name: string;
  volume: string;
  subtitle: string;
  tagline: string;
  description: string;
  image: string;
  accentBg?: string;
}

export interface CookingVerb {
  id: string;
  verb: string;
  recipeTitle: string;
  description: string;
  prepTime: string;
  servings: string;
  recommendedOil: 'Drizzle' | 'Sizzle' | 'Frizzle';
  ingredients: string[];
  steps: string[];
  image: string;
  imageAlt: string;
}

export interface SocialItem {
  id: string;
  image: string;
  alt: string;
  handle: string;
  caption: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-wok',
    image: './images/hero-wok.jpg',
    alt: 'Sizzling greens and aromatics cooking in a hot wok with SOLIA olive oil',
    badge: 'FRESH HARVEST',
    headline: 'Squeeze Every Drop.',
    subheadline: 'Single-origin Picual olive oil crafted for everyday cooking and bold finishing.',
    ctaLabel: 'SHOP THE LINEUP',
    productId: 'trio',
  },
  {
    id: 'hero-chips',
    image: './images/hero-chips.jpg',
    alt: 'Golden kettle-cooked potato chips fried in SOLIA Sizzle Extra Virgin Olive Oil',
    badge: 'BACK IN STOCK',
    headline: 'Crisp, Salty, Sizzled.',
    subheadline: 'Kettle-cooked exclusively in Sizzle Extra Virgin Olive Oil with Spanish sea salt.',
    ctaLabel: 'GET THE CHIPS',
    productId: 'chips',
  },
  {
    id: 'hero-bottle',
    image: './images/hero-bottle.jpg',
    alt: 'SOLIA Drizzle and Sizzle green squeeze bottles on a sunlit kitchen counter',
    badge: 'NEVER BLENDED',
    headline: 'Good Oil, Good Food.',
    subheadline: 'Harvested in Jaen & Alentejo, bottled fresh so every squeeze tastes like peak season.',
    ctaLabel: 'SHOP DRIZZLE',
    productId: 'drizzle',
  },
];

export const PROMO_SLIDES: PromoSlide[] = [
  {
    id: 'promo-trio',
    badge: 'THE DO-IT-ALL SET',
    title: 'Get The Trio',
    description: 'Three oils for all your cooking, baking, frying, and dressing.',
    cta: 'SHOP THE TRIO',
    bgColor: '#9eef80',
    bgClass: 'bg-squeeze-bottle-green',
    image: './images/product-trio.jpg',
    imageAlt: 'SOLIA Trio featuring Drizzle, Sizzle, and Frizzle bottles together',
    productId: 'trio',
  },
  {
    id: 'promo-chips',
    badge: 'BACK IN STOCK',
    title: 'Get The Chips',
    description: 'Kettle-cooked exclusively in Sizzle Extra Virgin Olive Oil with Spanish sea salt.',
    cta: 'GET THE CHIPS',
    bgColor: '#fbd535',
    bgClass: 'bg-mustard-sun',
    image: './images/promo-chips.jpg',
    imageAlt: 'Bags and bowl of SOLIA olive oil kettle-cooked potato chips',
    productId: 'chips',
  },
  {
    id: 'promo-duo',
    badge: 'FRESHNESS FIRST',
    title: 'Drizzle & Sizzle',
    description: 'Harvested in Alentejo, Portugal and squeezed fresh right into your kitchen.',
    cta: 'SHOP THE DUO',
    bgColor: '#f6e6d9',
    bgClass: 'bg-buttery-peach',
    image: './images/hero-bottle.jpg',
    imageAlt: 'SOLIA Drizzle and Sizzle squeeze bottles pouring golden extra virgin olive oil',
    productId: 'drizzle',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'drizzle',
    tag: 'FINISHING OIL',
    price: 25,
    badge: 'PUNCHY',
    name: 'Drizzle',
    volume: '500 ML',
    subtitle: 'Extra Virgin Olive Oil',
    tagline: 'Made for eating, never heating.',
    description:
      'Early-harvest Picual olives picked young for maximum polyphenols, bright grassy aroma, and a peppery finish.',
    image: './images/product-drizzle.jpg',
    accentBg: '#9eef80',
  },
  {
    id: 'sizzle',
    tag: 'COOKING OIL',
    price: 16,
    badge: 'MELLOW',
    name: 'Sizzle',
    volume: '750 ML',
    subtitle: 'Extra Virgin Olive Oil',
    tagline: 'Use it every day, in every way.',
    description:
      'Mid-to-late harvest Picual olives pressed into a smooth, buttery cooking oil built for roasting, sauteing, and baking.',
    image: './images/product-sizzle.jpg',
    accentBg: '#d1e030',
  },
  {
    id: 'frizzle',
    tag: 'HIGH HEAT COOKING OIL',
    price: 14,
    badge: 'NEUTRAL',
    name: 'Frizzle',
    volume: '750 ML',
    subtitle: 'High Heat Cooking Oil',
    tagline: 'Your new high heat kitchen hero.',
    description:
      'Refined olive oil with a 490F smoke point and clean neutral flavor made for searing, grilling, and crisp shallow frying.',
    image: './images/product-frizzle.jpg',
    accentBg: '#fbd535',
  },
];

export const EXTRA_PRODUCTS: Product[] = [
  {
    id: 'trio',
    tag: 'THE DO-IT-ALL SET',
    price: 49,
    badge: 'BEST VALUE',
    name: 'The Trio',
    volume: '3 BOTTLES',
    subtitle: 'Drizzle + Sizzle + Frizzle',
    tagline: 'Three oils for every flame, pan, and plate.',
    description:
      'Our full kitchen lineup in one bundle: Drizzle (500 ml), Sizzle (750 ml), and Frizzle (750 ml).',
    image: './images/product-trio.jpg',
    accentBg: '#d1e030',
  },
  {
    id: 'chips',
    tag: 'PANTRY SNACK',
    price: 24,
    badge: 'BACK IN STOCK',
    name: 'SOLIA Potato Chips (4-Pack)',
    volume: '4 x 5 OZ',
    subtitle: 'Kettle-Cooked in Sizzle EVOO',
    tagline: 'Shatteringly crisp with Spanish sea salt.',
    description:
      'Thick-cut potatoes kettle-cooked exclusively in Sizzle Extra Virgin Olive Oil and dusted with flaky sea salt.',
    image: './images/promo-chips.jpg',
    accentBg: '#fbd535',
  },
];

export const ALL_PRODUCTS: Product[] = [...PRODUCTS, ...EXTRA_PRODUCTS];

export const CATALOG_BY_ID: Record<ProductId, Product> = ALL_PRODUCTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ProductId, Product>
);

export const FUN_FACTS: string[] = [
  'Olives are actually a fruit, and olive oil is their juice. Fresh is best!',
  "A chicken can live for MONTHS with its head cut off. Isn't that crazy??",
  'Our Picual olives are harvested early in October when antioxidants and peppery flavor peak.',
  "Squeeze bottles aren't just fun — they keep oxygen out so your olive oil stays fresh longer.",
];

export const COOKING_VERBS: CookingVerb[] = [
  {
    id: 'sear',
    verb: 'Sear',
    recipeTitle: 'Vermouth Braised Beef with Herb Relish',
    description:
      'Deeply caramelized chuck roast seared hard in Frizzle, braised low in dry vermouth, and finished with a bright herb-and-Drizzle relish.',
    prepTime: '3 hrs 15 mins',
    servings: '6 servings',
    recommendedOil: 'Frizzle',
    ingredients: [
      '3 lb boneless beef chuck roast, patted dry and salted generously',
      '3 tbsp SOLIA Frizzle for hard searing',
      '1 cup dry white vermouth + 1 cup beef stock',
      '4 shallots, halved, and 6 smashed garlic cloves',
      '1 cup chopped parsley, dill, capers, lemon zest, and 1/4 cup SOLIA Drizzle',
    ],
    steps: [
      'Heat Frizzle in a heavy Dutch oven over medium-high until shimmering; sear beef on all sides until deeply browned.',
      'Lower heat, soften shallots and garlic, then deglaze with dry vermouth and stock.',
      'Cover and braise at 325F for 2.5 to 3 hours until fork-tender.',
      'Whisk chopped herbs, capers, lemon zest, and generous pours of Drizzle; spoon over warm shredded beef.',
    ],
    image: './images/recipe-sear.jpg',
    imageAlt: 'SOLIA vermouth braised beef topped with vibrant green herb relish',
  },
  {
    id: 'fry',
    verb: 'Fry',
    recipeTitle: 'Crispy Halloumi & Shallot Pan-Fry',
    description:
      'Golden-crusted slabs of halloumi shallow-fried in Frizzle with blistered shallots, honey, and cracked black pepper.',
    prepTime: '20 mins',
    servings: '4 servings',
    recommendedOil: 'Frizzle',
    ingredients: [
      '8 oz halloumi cheese, sliced into 1/2-inch slabs',
      '1/4 cup SOLIA Frizzle',
      '2 thinly sliced shallots',
      '2 tbsp wildflower honey + lemon juice',
      'Fresh oregano leaves and flaky sea salt',
    ],
    steps: [
      'Warm Frizzle in a cast-iron skillet over medium-high heat and fry shallots until crisp; transfer to paper towel.',
      'Lay halloumi in the hot oil and fry 2 minutes per side until deeply golden and crisp at the edges.',
      'Plate warm, scatter crispy shallots and oregano, then finish with honey and lemon.',
    ],
    image: './images/recipe-sear.jpg',
    imageAlt: 'SOLIA golden pan-fried halloumi sizzling in olive oil',
  },
  {
    id: 'grill',
    verb: 'Grill',
    recipeTitle: 'Charred Summer Squash & Lemon Herb Skewers',
    description:
      'Smoky flame-kissed zucchini, yellow squash, and red onion brushed with Sizzle and drenched in garlicky Drizzle off the grates.',
    prepTime: '30 mins',
    servings: '4 servings',
    recommendedOil: 'Sizzle',
    ingredients: [
      '3 medium zucchini and yellow squash, cut into thick coins',
      '1 red onion, cut into wedges',
      '3 tbsp SOLIA Sizzle + 1 tsp kosher salt',
      '2 tbsp SOLIA Drizzle, grated garlic, and mint leaves',
      '1 charred lemon for squeezing',
    ],
    steps: [
      'Toss vegetables with Sizzle, salt, and cracked pepper; thread onto skewers.',
      'Grill over high heat 3 to 4 minutes per side until blistered and tender-crisp.',
      'Slide onto a warm platter, squeeze charred lemon over top, and finish generously with Drizzle and mint.',
    ],
    image: './images/recipe-grill.jpg',
    imageAlt: 'SOLIA charred vegetables grilled over open flames with olive oil and herbs',
  },
  {
    id: 'roast',
    verb: 'Roast',
    recipeTitle: 'Jammy Tomato & Garlic Confit Roast',
    description:
      'Sweet cherry tomatoes and whole garlic cloves slow-roasted in Sizzle until bursting, ready to spoon over crusty bread or pasta.',
    prepTime: '45 mins',
    servings: '4 servings',
    recommendedOil: 'Sizzle',
    ingredients: [
      '2 pints cherry tomatoes on the vine',
      '1 head of garlic, cloves peeled',
      '1/2 cup SOLIA Sizzle',
      '3 sprigs fresh thyme and a pinch of chili flakes',
      'Warm sourdough and whipped ricotta for serving',
    ],
    steps: [
      'Arrange tomatoes, garlic cloves, thyme, and chili flakes in a ceramic baking dish.',
      'Pour Sizzle evenly over everything and season with flaky salt.',
      'Roast at 375F for 35 to 40 minutes until skins split and garlic turns golden and spreadable.',
      'Spoon warm tomatoes and infused oil over ricotta toast.',
    ],
    image: './images/recipe-roast.jpg',
    imageAlt: 'SOLIA roasted seasonal vegetables glistening with golden olive oil',
  },
  {
    id: 'bake',
    verb: 'Bake',
    recipeTitle: 'Blood Orange & Rosemary Olive Oil Cake',
    description:
      'Ultra-moist Mediterranean crumb cake baked with Sizzle, bright citrus zest, and a crunchy turbinado sugar crust.',
    prepTime: '1 hr 10 mins',
    servings: '8 servings',
    recommendedOil: 'Sizzle',
    ingredients: [
      '1 cup SOLIA Sizzle',
      '1 3/4 cups all-purpose flour + 1 1/2 tsp baking powder',
      '3 large eggs and 1 cup granulated sugar',
      '3/4 cup whole milk, blood orange zest, and 1/3 cup fresh juice',
      '1 tsp finely minced rosemary + turbinado sugar for topping',
    ],
    steps: [
      'Whisk eggs, sugar, zest, and rosemary until pale and airy; stream in Sizzle slowly.',
      'Fold in dry ingredients alternately with milk and blood orange juice.',
      'Pour into a greased 9-inch springform pan, dust with turbinado sugar, and bake at 350F for 45 to 50 minutes.',
      'Cool 15 minutes and serve with a final whisper of Drizzle and flaky salt.',
    ],
    image: './images/recipe-bake.jpg',
    imageAlt: 'SOLIA golden olive oil citrus cake dusted with sugar on a warm ceramic plate',
  },
  {
    id: 'garnish',
    verb: 'Garnish',
    recipeTitle: 'Stracciatella, Peaches & Peppery Drizzle Plate',
    description:
      'Cool creamy stracciatella layered with ripe stone fruit, toasted pistachios, basil, and unapologetic ribbons of Drizzle.',
    prepTime: '10 mins',
    servings: '4 servings',
    recommendedOil: 'Drizzle',
    ingredients: [
      '8 oz fresh stracciatella or torn burrata',
      '2 ripe peaches or nectarines, wedged',
      '3 tbsp SOLIA Drizzle',
      '1/4 cup crushed roasted pistachios',
      'Torn basil, flaky salt, and freshly cracked black pepper',
    ],
    steps: [
      'Spread cold stracciatella across a shallow ceramic plate in swoops.',
      'Tuck peach wedges into the cheese and scatter toasted pistachios and torn basil.',
      'Squeeze generous ribbons of Drizzle over every inch and finish with flaky salt.',
    ],
    image: './images/recipe-roast.jpg',
    imageAlt: 'SOLIA Mediterranean plate garnished with bright green olive oil',
  },
  {
    id: 'knead',
    verb: 'Knead',
    recipeTitle: 'Dimpled Rosemary & Sea Salt Focaccia',
    description:
      'Pillow-soft overnight focaccia dough enriched with Sizzle, dimpled deep, and baked until shattering crisp underneath.',
    prepTime: '2 hrs (plus overnight rest)',
    servings: '8 squares',
    recommendedOil: 'Sizzle',
    ingredients: [
      '4 cups bread flour and 2 cups warm water',
      '2 tsp instant yeast and 2 tsp kosher salt',
      '1/3 cup SOLIA Sizzle (divided for pan and dimpling)',
      '2 tbsp fresh rosemary needles and Maldon sea salt',
    ],
    steps: [
      'Mix flour, water, yeast, salt, and 2 tbsp Sizzle until shaggy; fold gently every 30 minutes for 2 hours, then chill overnight.',
      'Coat a rimmed baking pan generously with Sizzle and stretch dough to the corners.',
      'Let rise until bubbly, drizzle more Sizzle on top, dimple deeply with fingertips, and top with rosemary and sea salt.',
      'Bake at 450F for 22 to 25 minutes until deeply golden and crisp.',
    ],
    image: './images/recipe-bake.jpg',
    imageAlt: 'SOLIA golden crusty rosemary olive oil focaccia fresh from the oven',
  },
];

export const SOCIAL_GALLERY: SocialItem[] = [
  {
    id: 'social-1',
    image: './images/recipe-sear.jpg',
    alt: 'SOLIA braised beef topped with bright green herb relish',
    handle: '@getsolia',
    caption: 'Sunday sear + vermouth braise finished with a heavy pour of Drizzle.',
  },
  {
    id: 'social-2',
    image: './images/recipe-bake.jpg',
    alt: 'SOLIA freshly baked olive oil cake sliced on a linen tablecloth',
    handle: '@getsolia',
    caption: 'Baking with Sizzle makes every crumb taste like summer.',
  },
  {
    id: 'social-3',
    image: './images/social-table.jpg',
    alt: 'Sunlit dinner table spread with Mediterranean plates and SOLIA bottles',
    handle: '@getsolia',
    caption: 'Pass the green bottles — dinner club at golden hour.',
  },
  {
    id: 'social-4',
    image: './images/social-pancakes.jpg',
    alt: 'SOLIA fluffy golden pancakes drizzled with olive oil and maple syrup',
    handle: '@getsolia',
    caption: 'Olive oil pancakes + flaky salt. Trust the squeeze.',
  },
  {
    id: 'social-5',
    image: './images/recipe-grill.jpg',
    alt: 'SOLIA charred grilled vegetables glistening with olive oil',
    handle: '@getsolia',
    caption: 'High-heat char meets bright Picual pepperiness.',
  },
  {
    id: 'social-6',
    image: './images/recipe-roast.jpg',
    alt: 'SOLIA sheet pan roasted produce drizzled with extra virgin olive oil',
    handle: '@getsolia',
    caption: 'One sheet pan, a generous squeeze, zero leftovers.',
  },
];

export const MARQUEE_ITEMS: string[] = [
  'SO MANY WAYS TO SOLIA',
  '100% PICUAL OLIVES',
  'SINGLE ORIGIN',
  'NEVER BLENDED',
  'SQUEEZE BOTTLE FRESH',
  'HARVESTED IN SPAIN & PORTUGAL',
];

export const FOOTER_LINKS: FooterColumn[] = [
  {
    heading: 'Shop',
    links: [
      { label: 'Drizzle', href: '#shop' },
      { label: 'Sizzle', href: '#shop' },
      { label: 'Frizzle', href: '#shop' },
      { label: 'The Trio', href: '#promo' },
      { label: 'SOLIA Potato Chips', href: '#promo' },
      { label: 'Refill Cans', href: '#shop' },
    ],
  },
  {
    heading: 'About Us',
    links: [
      { label: 'Our Story', href: '#story' },
      { label: 'Harvest & Origin', href: '#story' },
      { label: 'Journal (Recipes)', href: '#recipes' },
      { label: 'Store Locator', href: '#footer' },
      { label: 'Wholesale', href: '#footer' },
      { label: 'FAQ', href: '#footer' },
    ],
  },
  {
    heading: 'Social',
    links: [
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'TikTok', href: 'https://tiktok.com' },
      { label: 'YouTube', href: 'https://youtube.com' },
      { label: 'Pinterest', href: 'https://pinterest.com' },
    ],
  },
];
