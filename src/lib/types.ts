export interface AartiTiming {
  name: string;
  time: string;
  note?: string;
}

export interface Temple {
  slug: string;
  name: string;
  hindiName: string;
  city: string;
  district: "Ayodhya" | "Lucknow" | "Naimisharanya" | "Barabanki" | "Sultanpur";
  deity: string;
  tagline: string;
  image: string;
  builtEra: string;
  architectureStyle: string;
  openHours: string;
  entryFee: string;
  rating: number;
  reviewsCount: number;
  featured?: boolean;
  coordinates: string;
  address: string;
  shortDescription: string;
  history: string[];
  significance: string[];
  highlights: string[];
  aartiTimings: AartiTiming[];
  majorFestivals: string[];
  howToReach: {
    rail: string;
    air: string;
    road: string;
  };
  visitorTips: string[];
  relatedProductSlugs: string[];
}

export interface TempleEvent {
  slug: string;
  title: string;
  hindiTitle: string;
  category: "Festival" | "Katha" | "Aarti" | "Parikrama" | "Seva";
  city: string;
  venue: string;
  dateISO: string;
  displayDate: string;
  timeRange: string;
  image: string;
  organizer: string;
  entryType: "Free Entry" | "Pass Required" | "Donation Seva";
  spotsLeft: number;
  featured?: boolean;
  summary: string;
  description: string[];
  schedule: { time: string; activity: string }[];
  highlights: string[];
}

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  mrp: number;
  inStock: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  slug: string;
  id: string;
  name: string;
  hindiName: string;
  category:
  | "Pooja Thali"
  | "Dhoop & Agarbatti"
  | "Diya & Lighting"
  | "Murti & Idols"
  | "Rudraksha & Mala"
  | "Havan & Samagri"
  | "Sacred Vessels"
  | "Scriptures";
  origin: string;
  badge?: string;
  image: string;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  description: string[];
  whatsInside: string[];
  howToUse: string[];
  purityNote: string;
  shippingNote: string;
  featured?: boolean;
  variants: ProductVariant[];
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  hindiName: string;
  image: string;
  variantId: string;
  variantLabel: string;
  price: number;
  mrp: number;
  quantity: number;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  hindiTitle: string;
  category:
  | "Pilgrimage"
  | "Rituals & Aarti"
  | "Heritage"
  | "Home Mandir"
  | "Scriptures"
  | "Wellness & Purity";
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  image: string;
  excerpt: string;
  featured?: boolean;
  quote?: {
    text: string;
    attribution: string;
  };
  sections: BlogSection[];
  takeaways: string[];
  relatedProductSlugs: string[];
}
