import type { EditorialStory, Product, Testimonial } from '../types/boutique';

export const HERO_SLIDES = [
  {
    id: 'days-of-magic',
    eyebrow: "SUMMER COUTURE '26",
    title: 'The Days That Felt Like Magic',
    subtitle:
      'Weightless pure chiffons, hand-embroidered zardozi florals, and sunlit pastels sculpted for destination celebrations.',
    ctaLabel: 'Explore Sarees & Couture',
    filterCategory: 'sarees' as const,
    image: './images/hero-magic.jpg',
  },
  {
    id: 'garden-by-the-sea',
    eyebrow: 'FESTIVE RESORT EDIT',
    title: 'Garden By The Sea',
    subtitle:
      'Ethereal organza lehengas, scalloped pearls, and breezy silhouettes crafted for coastal pheras and sundowner soirées.',
    ctaLabel: 'Shop Festive Lehengas',
    filterCategory: 'lehengas' as const,
    image: './images/hero-garden.jpg',
  },
];

export const CATEGORY_STRIP = [
  {
    label: 'Express Delivery',
    sublabel: 'Ships in 48 hrs',
    filter: 'all' as const,
    readyOnly: true,
    image: './images/prod-pink-saree.jpg',
  },
  {
    label: 'Chiffon Sarees',
    sublabel: 'Signature Drapes',
    filter: 'sarees' as const,
    readyOnly: false,
    image: './images/prod-champagne-organza.jpg',
  },
  {
    label: 'Pastel Lehengas',
    sublabel: 'Bridal & Guest',
    filter: 'lehengas' as const,
    readyOnly: false,
    image: './images/prod-alice-lehenga.jpg',
  },
  {
    label: 'Kurta Sets',
    sublabel: 'Haldi & Festive',
    filter: 'kurta-sets' as const,
    readyOnly: false,
    image: './images/prod-haldi-kurta.jpg',
  },
  {
    label: 'Summer Pret',
    sublabel: 'Resort Co-ords',
    filter: 'summer-pret' as const,
    readyOnly: false,
    image: './images/prod-lavender-coord.jpg',
  },
  {
    label: 'Bridesmaid Edit',
    sublabel: 'Curated Looks',
    filter: 'bridesmaid' as const,
    readyOnly: false,
    image: './images/prod-mint-sharara.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-pink-zareen',
    slug: 'pink-zareen-saree',
    title: 'Pink Zareen Pure Chiffon Saree',
    subtitle: 'Hand-embroidered resham & pearl scalloped border',
    category: 'sarees',
    occasions: ['wedding-guest', 'cocktail', 'trousseau'],
    priceInr: 64000,
    badge: 'Bestseller',
    readyToShip: true,
    fabric: '100% Pure Viscose Chiffon',
    craftsmanship: '140 hours of Aari, Resham & Freshwater Pearl Handwork',
    deliveryWindow: 'Ships in 48 Hours (Ready to Ship)',
    blouseIncluded: true,
    images: ['./images/prod-pink-saree.jpg', './images/editorial-craft.jpg'],
    colors: [
      { name: 'Dusty Rose', hex: '#D9A7A7' },
      { name: 'Ivory Mist', hex: '#EFE9E1' },
    ],
    sizes: ['Free Size (Saree)', 'XS', 'S', 'M', 'L', 'XL', 'Custom'],
    description:
      'Draped in featherlight pure chiffon in our signature dusty rose tint, the Zareen Saree blooms with tonal silk-thread botanicals and a delicate scalloped pearl edge that moves effortlessly from sunlit day pheras to twilight cocktails.',
    stylingNote:
      'Pair with uncut polki studs and an ivory raw-silk corset blouse for timeless understatement.',
    rating: 4.9,
    reviewCount: 42,
  },
  {
    id: 'prod-alice-lehenga',
    slug: 'alice-pastel-lehenga',
    title: 'Alice Ivory & Sage Botanical Lehenga',
    subtitle: 'Raw silk flared kalidar with sheer organza dupatta',
    category: 'lehengas',
    occasions: ['mehendi', 'wedding-guest', 'trousseau'],
    priceInr: 80000,
    badge: 'New Arrival',
    readyToShip: false,
    fabric: 'Pure Mulberry Raw Silk & Silk Organza',
    craftsmanship: '220 hours of French Knots, Zardozi & Cut-Dana',
    deliveryWindow: 'Made to Order • 3–4 Weeks',
    blouseIncluded: true,
    images: ['./images/prod-alice-lehenga.jpg', './images/hero-garden.jpg'],
    colors: [
      { name: 'Ivory Sage', hex: '#D5DEC9' },
      { name: 'Blush Cream', hex: '#EAD7CE' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    description:
      'Inspired by dew-kissed heritage gardens, the Alice Lehenga features twenty-four sculpted kalis embroidered with sage vines, pastel blossoms, and hand-tacked sequins finished with an airy organza odhani.',
    stylingNote:
      'Ideal for afternoon mehendi lawns or intimate destination weddings. Style with dewy skin and jasmine hair accents.',
    rating: 5.0,
    reviewCount: 28,
  },
  {
    id: 'prod-red-anargul',
    slug: 'red-anargul-lehenga-set',
    title: 'Vermilion Anargul Organza Lehenga',
    subtitle: 'Heirloom gota patti & antique gold floral work',
    category: 'lehengas',
    occasions: ['sangeet', 'wedding-guest', 'trousseau'],
    priceInr: 74000,
    badge: 'Limited Edit',
    readyToShip: true,
    fabric: 'Pure Silk Organza & Satin Lining',
    craftsmanship: '185 hours of Gota Patti, Dori & Kasab Embroidery',
    deliveryWindow: 'Ships in 48 Hours (Ready to Ship)',
    blouseIncluded: true,
    images: ['./images/prod-red-anargul.jpg', './images/editorial-craft.jpg'],
    colors: [
      { name: 'Vermilion Rose', hex: '#B93E3E' },
      { name: 'Sindoor Crimson', hex: '#982B2B' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    description:
      'A radiant celebration of heritage red reimagined without weight. Crafted in crisp silk organza with hand-beaten gold gota motifs and an intricate sweetheart choli.',
    stylingNote:
      'Elevate with antique gold chandbalis and a sleek low bun for pheras or sangeet nights.',
    rating: 4.9,
    reviewCount: 35,
  },
  {
    id: 'prod-blue-crystal',
    slug: 'blue-crystal-garden-saree',
    title: 'Ice Blue Crystal Garden Saree',
    subtitle: 'Silver sequin & crystal-embellished georgette drape',
    category: 'sarees',
    occasions: ['cocktail', 'sangeet', 'wedding-guest'],
    priceInr: 84000,
    compareAtInr: 105000,
    badge: 'Bestseller',
    readyToShip: true,
    fabric: 'Pure Viscose Georgette',
    craftsmanship: '160 hours of Micro-Crystal, Cut-Pipe & Sequin Work',
    deliveryWindow: 'Ships in 48 Hours (Ready to Ship)',
    blouseIncluded: true,
    images: ['./images/prod-blue-saree.jpg', './images/hero-magic.jpg'],
    colors: [
      { name: 'Powder Ice Blue', hex: '#BFD4E2' },
      { name: 'Moonlight Silver', hex: '#D6DCE0' },
    ],
    sizes: ['Free Size (Saree)', 'XS', 'S', 'M', 'L', 'Custom'],
    description:
      'Designed to catch candlelight from every angle, this powder-blue georgette saree cascades with hand-sewn tonal crystals and silver glass beads.',
    stylingNote:
      'Style with diamond tennis bracelets and metallic heels for effortless cocktail glamour.',
    rating: 4.8,
    reviewCount: 51,
  },
  {
    id: 'prod-haldi-anarkali',
    slug: 'sunbeam-haldi-anarkali',
    title: 'Sunbeam Chanderi Anarkali Set',
    subtitle: 'Butter-yellow embroidered kurta, churidar & organza dupatta',
    category: 'kurta-sets',
    occasions: ['haldi', 'mehendi', 'trousseau'],
    priceInr: 38500,
    badge: 'Express Ship',
    readyToShip: true,
    fabric: 'Handloom Chanderi Silk & Mulmul Lining',
    craftsmanship: '95 hours of Ivory Resham & Pearl Sitara Work',
    deliveryWindow: 'Ships in 48 Hours (Ready to Ship)',
    blouseIncluded: false,
    images: ['./images/prod-haldi-kurta.jpg', './images/editorial-craft.jpg'],
    colors: [
      { name: 'Butter Sunbeam', hex: '#F3D98B' },
      { name: 'Ivory Petal', hex: '#F5EFE6' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    description:
      'A joyful sunlit butter-yellow anarkali cut in breathable handwoven Chanderi silk, delicately finished with ivory floral embroidery along the yoke and hemline.',
    stylingNote:
      'Made for sun-drenched haldi mornings. Pair with floral kaleeras and embroidered juttis.',
    rating: 4.9,
    reviewCount: 64,
  },
  {
    id: 'prod-mint-sharara',
    slug: 'pistachio-mint-sharara-set',
    title: 'Pistachio Noor Mirror Sharara Set',
    subtitle: 'Flared georgette sharara with hand-embellished short kurti',
    category: 'bridesmaid',
    occasions: ['mehendi', 'haldi', 'sangeet'],
    priceInr: 46000,
    badge: 'Bestseller',
    readyToShip: true,
    fabric: 'Pure Georgette & Crepe Lining',
    craftsmanship: '120 hours of Real Mirror, Dori & Pearl Tassels',
    deliveryWindow: 'Ships in 48 Hours (Ready to Ship)',
    blouseIncluded: false,
    images: ['./images/prod-mint-sharara.jpg', './images/hero-garden.jpg'],
    colors: [
      { name: 'Pistachio Mint', hex: '#B9D6C2' },
      { name: 'Seafoam Sage', hex: '#9EC0AC' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    description:
      'Playful yet elevated for the modern bridesmaid squad. Features a flared tiered sharara paired with a mirror-worked peplum kurti and delicate pearl-edged dupatta.',
    stylingNote:
      'Dance-ready silhouette for high-energy mehendi afternoons and poolside sangeet brunches.',
    rating: 4.9,
    reviewCount: 39,
  },
  {
    id: 'prod-champagne-organza',
    slug: 'champagne-tissue-organza-saree',
    title: 'Champagne Dusk Tissue Organza Saree',
    subtitle: 'Luminous gold tissue drape with hand-beaded floral pallu',
    category: 'sarees',
    occasions: ['cocktail', 'wedding-guest', 'trousseau'],
    priceInr: 58000,
    badge: 'New Arrival',
    readyToShip: false,
    fabric: 'Pure Silk Tissue Organza',
    craftsmanship: '130 hours of Gold Zari, Sequins & Nakshi Handwork',
    deliveryWindow: 'Made to Order • 2–3 Weeks',
    blouseIncluded: true,
    images: ['./images/prod-champagne-organza.jpg', './images/editorial-craft.jpg'],
    colors: [
      { name: 'Champagne Gold', hex: '#DFC9A6' },
      { name: 'Warm Sand', hex: '#D8C2B0' },
    ],
    sizes: ['Free Size (Saree)', 'XS', 'S', 'M', 'L', 'Custom'],
    description:
      'Woven with a whisper-soft metallic sheen, our Champagne Dusk saree marries architectural organza pleats with delicate hand-embroidered meadow florals.',
    stylingNote:
      'Wear with a halter-neck tissue blouse and baroque pearl drops for reception elegance.',
    rating: 5.0,
    reviewCount: 22,
  },
  {
    id: 'prod-lavender-coord',
    slug: 'lilac-breeze-draped-coord',
    title: 'Lilac Breeze Draped Cape Co-ord',
    subtitle: 'Contemporary silk bustier, tailored pants & embroidered cape',
    category: 'summer-pret',
    occasions: ['cocktail', 'mehendi', 'wedding-guest'],
    priceInr: 34000,
    badge: 'Express Ship',
    readyToShip: true,
    fabric: 'Pure Crepe Silk & Chiffon Cape',
    craftsmanship: '75 hours of Tonal Thread & Micro-Beading',
    deliveryWindow: 'Ships in 48 Hours (Ready to Ship)',
    blouseIncluded: false,
    images: ['./images/prod-lavender-coord.jpg', './images/hero-magic.jpg'],
    colors: [
      { name: 'Pastel Lilac', hex: '#CBBAD8' },
      { name: 'Powder Mauve', hex: '#D6BFC8' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Effortless resort couture designed for sunset welcome dinners and destination cocktail hours. Tailored high-waist trousers anchor a hand-beaded bustier and fluid chiffon cape.',
    stylingNote:
      'Pair with sculptural silver cuffs and strappy ivory sandals.',
    rating: 4.8,
    reviewCount: 31,
  },
];

export const OCCASION_CARDS = [
  {
    title: 'Haldi Sunbeams',
    subtitle: 'Chanderi anarkalis & sunlit yellows',
    occasion: 'haldi' as const,
    image: './images/prod-haldi-kurta.jpg',
  },
  {
    title: 'Mehendi Gardens',
    subtitle: 'Pastel shararas & botanical lehengas',
    occasion: 'mehendi' as const,
    image: './images/prod-mint-sharara.jpg',
  },
  {
    title: 'Cocktail & Sangeet',
    subtitle: 'Crystal georgettes & draped capes',
    occasion: 'cocktail' as const,
    image: './images/prod-blue-saree.jpg',
  },
  {
    title: 'Bridal Trousseau',
    subtitle: 'Heirloom chiffons & vermilion weaves',
    occasion: 'trousseau' as const,
    image: './images/prod-red-anargul.jpg',
  },
];

export const PRESS_LOGOS = [
  'VOGUE INDIA',
  "HARPER'S BAZAAR",
  'ELLE INDIA',
  'BRIDES TODAY',
  'VERVE MAGAZINE',
  'GRAZIA',
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Ananya Sharma',
    city: 'Mumbai • Udaipur Wedding',
    occasion: 'Sister of the Bride',
    outfitTitle: 'Pink Zareen Pure Chiffon Saree',
    quote:
      'The chiffon draped like liquid air. I had a bespoke blouse fitting at the atelier, and the fit arrived flawless on the very first try.',
    rating: 5,
    avatarImage: './images/prod-pink-saree.jpg',
  },
  {
    id: 'test-2',
    clientName: 'Meera Kapoor',
    city: 'London, UK',
    occasion: 'Destination Mehendi',
    outfitTitle: 'Alice Ivory & Sage Lehenga',
    quote:
      'Every guest asked where my lehenga was from. The pastel sage embroidery looked extraordinary in natural afternoon light, and shipping to London took just 5 days.',
    rating: 5,
    avatarImage: './images/prod-alice-lehenga.jpg',
  },
  {
    id: 'test-3',
    clientName: 'Rhea Malhotra',
    city: 'New Delhi',
    occasion: 'Cocktail Reception',
    outfitTitle: 'Ice Blue Crystal Garden Saree',
    quote:
      'Subtle sparkle without ever feeling heavy. Visiting the Ravali Rao Design atelier felt warm, personal, and deeply attentive to every finishing detail.',
    rating: 5,
    avatarImage: './images/prod-blue-saree.jpg',
  },
];

export const EDITORIAL_STORIES: EditorialStory[] = [
  {
    id: 'story-chiffon',
    tag: 'ATELIER CRAFT',
    title: 'Inside 140 Hours of Hand-Embroidered Pure Chiffon',
    excerpt:
      'Why pure viscose chiffon remains the soul of our summer atelier—and how master karigars balance delicate pearl zardozi on featherlight weaves.',
    readTime: '4 min read',
    date: 'Atelier Journal',
    image: './images/editorial-craft.jpg',
    content: [
      'True pure chiffon behaves like water on an embroidery frame—stretch it a millimeter too tightly and the weave loses its signature fluid bounce; leave it too slack and fine resham stitches ripple.',
      'At the Ravali Rao Design workshop, every signature saree begins with custom-dyed mineral pastel baths before being stretched across seasoned wooden addas. Master artisans spend between 120 and 180 hours placing micro-pearls, French knots, and tonal silk threads.',
      'The result is heirloom Indian couture that refuses to weigh you down—crafted to be worn barefoot by the sea or beneath crystal chandeliers, and treasured across generations.',
    ],
  },
  {
    id: 'story-trousseau',
    tag: 'STYLING GUIDE',
    title: 'Curating a Weightless Destination Wedding Trousseau',
    excerpt:
      'From sunlit haldi Chanderi sets to crystal-kissed cocktail drapes—how to pack five unforgettable looks into one carry-on.',
    readTime: '5 min read',
    date: 'Trousseau Edit',
    image: './images/hero-garden.jpg',
    content: [
      'Modern destination weddings span sunlit coastal brunches, breezy terrace mehendis, and candlelit heritage dinners. Heavy stiff velvets are giving way to breathable raw silks, tissue organzas, and pure chiffons.',
      'Start with one statement vermilion or sage lehenga for the ceremony, add two versatile pastel sarees with interchangeable blouses, and anchor daytime events with an effortlessly packable draped co-ord.',
    ],
  },
  {
    id: 'story-atelier',
    tag: 'FLAGSHIP ATELIER',
    title: 'A Sanctuary of Pastels & Heirloom Craft',
    excerpt:
      'Step inside the Ravali Rao Design salon—limewash travertine arches, bespoke blouse fittings, and private bridal styling consultations.',
    readTime: '3 min read',
    date: 'Boutique Notes',
    image: './images/atelier-store.jpg',
    content: [
      'Designed as an oasis away from city rush, the Ravali Rao Design flagship invites brides, bridesmaids, and families to experience fabrics in natural daylight.',
      'When you visit our salon for a private styling appointment, our stylists guide every color customisation, hemline length, and blouse silhouette.',
    ],
  },
];
