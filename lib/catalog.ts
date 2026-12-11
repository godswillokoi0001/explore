export interface ProductGalleryImage {
  src: string;
  alt: string;
  fit?: 'contain' | 'cover';
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  priceLabel?: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageFit: 'contain' | 'cover';
  featuredWide?: boolean;
  keyFeatures: string[];
  recommendedPairing: string[];
  gallery: ProductGalleryImage[];
  consultCategory: 'solar' | 'cctv' | 'starlink' | 'protection';
}

export interface CategoryFilter {
  id: string;
  label: string;
}

export interface PinnedSolutionStep {
  index: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  caption: string;
  categoryId: string;
}

export const IMAGES = {
  heroSolarSunset: '/images/hero_solar_sunset.jpg',
  productInverter: '/images/product_inverter.jpg',
  productSolarPanel: '/images/product_solar_panel.jpg',
  productCctvCamera: '/images/product_cctv_camera.jpg',
  productStarlinkKit: '/images/product_starlink_kit.jpg',
  productDoorbell: 'visual:doorbell',
  showcaseStreetLight: 'visual:street-light',
  showcaseProtectionPanel: '/images/showcase_protection_panel.jpg',
  productFireBall: 'visual:fire-ball',
  showcaseInstallation: '/images/hero_solar_sunset.jpg',
};

export const CATEGORIES: CategoryFilter[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'solar-panels', label: 'Solar Panels' },
  { id: 'inverters-batteries', label: 'Inverters & Batteries' },
  { id: 'solar-accessories', label: 'Solar Accessories' },
  { id: 'cctv', label: 'CCTV Cameras' },
  { id: 'starlink', label: 'Starlink Kits' },
  { id: 'doorbells', label: 'Video Doorbells' },
  { id: 'street-lights', label: 'Solar Street Lights' },
  { id: 'electrical-protection', label: 'Electrical Protection' },
  { id: 'fire-protection', label: 'Fire Protection' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'inverter',
    slug: 'hybrid-solar-inverter-unit',
    name: 'Hybrid Solar Inverter Unit',
    category: 'inverters-batteries',
    categoryLabel: 'Inverters & Batteries',
    price: 485000,
    shortDescription:
      'Wall-mounted hybrid inverter unit designed for solar power backup and battery management.',
    fullDescription:
      'Wall-mounted hybrid solar inverter unit for managing solar panel input, battery storage, and AC backup loads across residential and commercial properties.',
    image: IMAGES.productInverter,
    imageFit: 'contain',
    featuredWide: true,
    keyFeatures: [
      'Integrates solar array, battery bank, and AC mains',
      'Front-panel status display for system monitoring',
      'Available for standalone purchase or full installation',
    ],
    recommendedPairing: [
      'Monocrystalline solar panels',
      'Surge Protection Devices (SPDs) & AC/DC breakers',
      'Automatic Voltage Switch (AVS) & fire protection',
    ],
    gallery: [
      { src: IMAGES.productInverter, alt: 'Inverter studio view', fit: 'contain' },
      { src: IMAGES.productSolarPanel, alt: 'Solar panel pairing view', fit: 'contain' },
      { src: IMAGES.showcaseProtectionPanel, alt: 'Protection panel integration', fit: 'cover' },
    ],
    consultCategory: 'solar',
  },
  {
    id: 'solar-panel',
    slug: 'monocrystalline-solar-panel',
    name: 'Monocrystalline Solar Panel',
    category: 'solar-panels',
    categoryLabel: 'Solar Panels',
    price: 165000,
    shortDescription:
      'High-efficiency dark-frame photovoltaic panel for rooftop and ground-mount arrays.',
    fullDescription:
      'Monocrystalline photovoltaic solar module engineered for high daytime harvest across residential roofs, offices, and commercial plazas.',
    image: IMAGES.productSolarPanel,
    imageFit: 'contain',
    featuredWide: true,
    keyFeatures: [
      'High-efficiency monocrystalline cell architecture',
      'Weather-sealed anodized dark frame for roof mounting',
      'Supports series and parallel array sizing',
    ],
    recommendedPairing: [
      'Hybrid Solar Inverter Unit',
      'DC surge protection and solar combiner breakers',
      'Professional rooftop mounting & cable routing',
    ],
    gallery: [
      { src: IMAGES.productSolarPanel, alt: 'Monocrystalline panel view', fit: 'contain' },
      { src: IMAGES.showcaseInstallation, alt: 'Rooftop solar installation', fit: 'cover' },
      { src: IMAGES.productInverter, alt: 'Hybrid inverter pairing', fit: 'contain' },
    ],
    consultCategory: 'solar',
  },
  {
    id: 'starlink',
    slug: 'starlink-connectivity-kit',
    name: 'Starlink Connectivity Kit',
    category: 'starlink',
    categoryLabel: 'Starlink Kits',
    price: 690000,
    shortDescription:
      'Satellite internet terminal kit with mount and router for residential and office connectivity.',
    fullDescription:
      'Complete Starlink satellite internet hardware terminal with mount and Wi-Fi router for reliable high-speed residential and office connectivity.',
    image: IMAGES.productStarlinkKit,
    imageFit: 'contain',
    keyFeatures: [
      'High-speed satellite internet dish, stand, and router',
      'Weather-resistant outdoor terminal housing',
      'Optional professional roof or mast mounting',
    ],
    recommendedPairing: [
      'Hybrid solar inverter backup for 24/7 uptime',
      'Outdoor weatherproof cable routing',
      'Surge protection at power entry point',
    ],
    gallery: [
      { src: IMAGES.productStarlinkKit, alt: 'Starlink kit studio view', fit: 'contain' },
      { src: IMAGES.showcaseInstallation, alt: 'Roof mounting context', fit: 'cover' },
      { src: IMAGES.productInverter, alt: 'Backup power pairing', fit: 'contain' },
    ],
    consultCategory: 'starlink',
  },
  {
    id: 'cctv',
    slug: 'bullet-cctv-camera',
    name: 'Bullet CCTV Camera',
    category: 'cctv',
    categoryLabel: 'CCTV Cameras',
    price: 78000,
    shortDescription:
      'Weather-sealed outdoor security camera for clear day and night perimeter monitoring.',
    fullDescription:
      'Rugged weather-sealed bullet CCTV surveillance camera designed for gates, compounds, and commercial perimeters with clear day/night capture.',
    image: IMAGES.productCctvCamera,
    imageFit: 'contain',
    keyFeatures: [
      'Weather-sealed enclosure for outdoor perimeter mounting',
      'Infrared night visibility for 24-hour coverage',
      'Clean cabling and recorder integration available',
    ],
    recommendedPairing: [
      'Smart Video Doorbell for front gate verification',
      'Solar backup inverter for uninterrupted recording',
      'Multi-camera site installation & NVR setup',
    ],
    gallery: [
      { src: IMAGES.productCctvCamera, alt: 'Bullet CCTV camera studio view', fit: 'contain' },
      { src: IMAGES.productDoorbell, alt: 'Video doorbell pairing', fit: 'contain' },
      { src: IMAGES.showcaseStreetLight, alt: 'Outdoor perimeter lighting', fit: 'cover' },
    ],
    consultCategory: 'cctv',
  },
  {
    id: 'doorbell',
    slug: 'smart-video-doorbell',
    name: 'Smart Video Doorbell',
    category: 'doorbells',
    categoryLabel: 'Video Doorbells',
    price: 95000,
    shortDescription:
      'Entry camera and intercom doorbell for instant visitor verification at gates and doors.',
    fullDescription:
      'Smart video intercom doorbell built for residential gates and office entrances, allowing immediate visitor check-in and two-way communication.',
    image: IMAGES.productDoorbell,
    imageFit: 'contain',
    keyFeatures: [
      'Clear entryway camera with two-way visitor audio',
      'Built for residential gates and office reception doors',
      'Instant mobile notification and visitor log support',
    ],
    recommendedPairing: [
      'Bullet CCTV Camera for compound perimeter',
      'Starlink Connectivity Kit for reliable remote alerts',
      'Professional entry wiring & mounting',
    ],
    gallery: [
      { src: IMAGES.productDoorbell, alt: 'Smart video doorbell view', fit: 'contain' },
      { src: IMAGES.productCctvCamera, alt: 'Perimeter CCTV pairing', fit: 'contain' },
      { src: IMAGES.productStarlinkKit, alt: 'Connectivity pairing', fit: 'contain' },
    ],
    consultCategory: 'cctv',
  },
  {
    id: 'street-light',
    slug: 'all-in-one-solar-street-light',
    name: 'All-in-One Solar Street Light',
    category: 'street-lights',
    categoryLabel: 'Solar Street Lights',
    price: 110000,
    shortDescription:
      'Integrated solar panel, battery, and LED luminaire for compounds and access roads.',
    fullDescription:
      'Autonomous dusk-to-dawn all-in-one solar street light combining photovoltaic panel, lithium storage, and high-output LED array for compounds and estates.',
    image: IMAGES.showcaseStreetLight,
    imageFit: 'cover',
    keyFeatures: [
      'Integrated solar panel, battery, and LED luminaire',
      'Automatic dusk-to-dawn sensing and brightness control',
      'Zero trenching required for compound or estate poles',
    ],
    recommendedPairing: [
      'Pole mounting brackets & hardware',
      'Bullet CCTV Camera for lit perimeter zones',
      'Multi-unit estate lighting consultation',
    ],
    gallery: [
      { src: IMAGES.showcaseStreetLight, alt: 'Solar street light installed', fit: 'cover' },
      { src: IMAGES.productSolarPanel, alt: 'Photovoltaic solar cell detail', fit: 'contain' },
      { src: IMAGES.productCctvCamera, alt: 'Perimeter security pairing', fit: 'contain' },
    ],
    consultCategory: 'solar',
  },
  {
    id: 'electrical-protection',
    slug: 'spd-avs-ac-dc-breakers',
    name: 'SPD, AVS & AC/DC Breakers',
    category: 'electrical-protection',
    categoryLabel: 'Electrical Protection',
    price: 0,
    priceLabel: 'Price on Request',
    shortDescription:
      'Surge protection devices, automatic voltage switches, solar protective devices, and AC/DC breakers.',
    fullDescription:
      'Complete electrical protection hardware including Surge Protection Devices (SPDs), Automatic Voltage Switches (AVS), and rated AC/DC circuit breakers.',
    image: IMAGES.showcaseProtectionPanel,
    imageFit: 'cover',
    keyFeatures: [
      'Surge Protection Devices (SPDs) for lightning & grid spikes',
      'Automatic Voltage Switches (AVS) to safeguard sensitive loads',
      'Rated DC and AC breakers for safe inverter isolation',
    ],
    recommendedPairing: [
      'Hybrid Solar Inverter Unit & battery banks',
      'Fire Ball & Fire Breakers for inverter room safety',
      'Distribution board inspection & sizing consultation',
    ],
    gallery: [
      { src: IMAGES.showcaseProtectionPanel, alt: 'Electrical protection panel', fit: 'cover' },
      { src: IMAGES.productFireBall, alt: 'Fire protection pairing', fit: 'contain' },
      { src: IMAGES.productInverter, alt: 'Inverter panel integration', fit: 'contain' },
    ],
    consultCategory: 'protection',
  },
  {
    id: 'fire-ball',
    slug: 'fire-ball-and-fire-breakers',
    name: 'Fire Ball & Fire Breakers',
    category: 'fire-protection',
    categoryLabel: 'Fire Protection',
    price: 45000,
    shortDescription:
      'Fire balls, fire breakers, and related fire protection hardware for inverter rooms and panels.',
    fullDescription:
      'Self-activating automatic fire extinguisher balls and thermal fire breakers designed for solar inverter rooms, server closets, and electrical distribution panels.',
    image: IMAGES.productFireBall,
    imageFit: 'contain',
    keyFeatures: [
      'Automatic activation on direct flame contact',
      'Compact mounting for inverter rooms and distribution boards',
      'Zero maintenance standby readiness for residential & commercial sites',
    ],
    recommendedPairing: [
      'SPDs, AVS & AC/DC Breakers',
      'Hybrid Solar Inverter Unit room setup',
      'Electrical & fire protection inspection',
    ],
    gallery: [
      { src: IMAGES.productFireBall, alt: 'Automatic fire ball unit', fit: 'contain' },
      { src: IMAGES.showcaseProtectionPanel, alt: 'Electrical distribution panel', fit: 'cover' },
      { src: IMAGES.productInverter, alt: 'Inverter room protection', fit: 'contain' },
    ],
    consultCategory: 'protection',
  },
];

export const PINNED_SOLUTIONS: PinnedSolutionStep[] = [
  {
    index: '01',
    kicker: '01 / Power Generation',
    title: 'Solar Equipment & Street Lights',
    description:
      'Panels, hybrid inverters, batteries, and autonomous solar street lighting for homes and plazas.',
    image: IMAGES.showcaseInstallation,
    imageAlt: 'Commercial and residential solar rooftop installation',
    caption: '01 — Solar Equipment & Street Lights',
    categoryId: 'solar-panels',
  },
  {
    index: '02',
    kicker: '02 / Surveillance',
    title: 'CCTV & Video Doorbells',
    description:
      'Perimeter cameras and smart entry doorbells positioned for clear visibility and recording.',
    image: IMAGES.productCctvCamera,
    imageAlt: 'Weather-sealed bullet CCTV security camera',
    caption: '02 — CCTV Cameras & Video Doorbells',
    categoryId: 'cctv',
  },
  {
    index: '03',
    kicker: '03 / Connectivity',
    title: 'Starlink Connectivity Kits',
    description:
      'High-speed satellite internet hardware with clean roof or mast mounting and cable routing.',
    image: IMAGES.productStarlinkKit,
    imageAlt: 'Starlink satellite internet terminal kit',
    caption: '03 — Starlink Kits & Roof Mounting',
    categoryId: 'starlink',
  },
  {
    index: '04',
    kicker: '04 / Safety Hardware',
    title: 'Electrical & Fire Protection',
    description:
      'Surge protection devices, automatic voltage switches, AC/DC breakers, fire breakers, and fire balls.',
    image: IMAGES.showcaseProtectionPanel,
    imageAlt: 'Electrical protection panel with SPDs and AC/DC breakers',
    caption: '04 — SPDs, AVS, Breakers & Fire Balls',
    categoryId: 'electrical-protection',
  },
];

export interface CartItem {
  id: string;
  name: string;
  price: number;
  img: string;
  qty: number;
}

export const DEFAULT_CART_ITEMS: CartItem[] = [
  {
    id: 'inverter',
    name: 'Hybrid Solar Inverter Unit',
    price: 485000,
    img: IMAGES.productInverter,
    qty: 1,
  },
  {
    id: 'solar-panel',
    name: 'Monocrystalline Solar Panel',
    price: 165000,
    img: IMAGES.productSolarPanel,
    qty: 1,
  },
  {
    id: 'cctv',
    name: 'Bullet CCTV Camera',
    price: 78000,
    img: IMAGES.productCctvCamera,
    qty: 1,
  },
];

export interface OrderRecord {
  ref: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  instructions?: string;
  deliveryMethod: string;
  paymentMethod: string;
  includeInstallation: boolean;
  items: CartItem[];
  subtotal: number;
  stageIndex: number; // 0: Received, 1: Confirmed, 2: Preparing, 3: Out for Delivery, 4: Delivered
  createdAt: string;
}

export const SAMPLE_ORDER: OrderRecord = {
  ref: 'TP-2026-0418',
  customerName: 'Chinedu Okafor (Sample)',
  phone: '0808 000 0000',
  email: 'customer@example.com',
  address: 'Plot 1045, Aroa N World Bank',
  city: 'Owerri',
  state: 'Imo State',
  deliveryMethod: 'Doorstep Delivery (Arranged via Dispatch)',
  paymentMethod: 'Bank Transfer (Account Confirmed on Order)',
  includeInstallation: false,
  items: DEFAULT_CART_ITEMS,
  subtotal: 728000,
  stageIndex: 2, // Preparing Order (Sample)
  createdAt: '2026-12-11T10:30:00Z',
};

export function formatNaira(amount: number): string {
  return '₦' + Number(amount).toLocaleString('en-NG');
}

export function getProductByIdOrSlug(key?: string | null): ProductItem {
  if (!key) return PRODUCTS[0];
  return (
    PRODUCTS.find((p) => p.id === key || p.slug === key) ?? PRODUCTS[0]
  );
}
