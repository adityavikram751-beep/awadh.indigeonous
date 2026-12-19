import { Product } from "@/lib/types";

export const products: Product[] = [
  {
    slug: "ayodhya-brass-pooja-thali",
    id: "prod-thali-01",
    name: "Handcrafted Brass Ghanti & Pooja Set",
    hindiName: "पीतल मंदिर घंटी एवं पूजा थाली सेट",
    category: "Pooja Thali",
    origin: "Moradabad & Ayodhya Artisans",
    badge: "Bestseller",
    image: "/images/prod-pooja-thali.jpg",
    rating: 4.9,
    reviewsCount: 318,
    featured: true,
    shortDescription:
      "7-piece heirloom antique brass thali engraved with sacred lotus borders — complete with diya, temple ghanti, kumkum dibbi, and incense holder.",
    description: [
      "Forged and hand-buffed by fourth-generation brass artisans in Uttar Pradesh, this timeless 7-piece Pooja Thali brings warmth and dignity to your daily mandir ritual.",
      "Every piece features a softly brushed antique satin finish that resists harsh glare and develops an even richer devotional patina with regular care."
    ],
    whatsInside: [
      "1 Engraved Brass Thali (10 inch / 12 inch option)",
      "1 Handcrafted Brass Ghanti (Temple Bell)",
      "1 Traditional Deepak (Oil Lamp)",
      "2 Lidded Kumkum & Chandan Dibbis",
      "1 Agarbatti / Dhoop Holder",
      "1 Small Panchamrit / Jal Katori & Spoon"
    ],
    howToUse: [
      "Before first use, gently rinse with warm water, lemon juice, and soft cotton cloth.",
      "Fill dibbis with pure roli, haldi, and sandalwood paste for daily morning aarti.",
      "Dry immediately after washing to preserve the golden antique sheen."
    ],
    purityNote: "100% solid food-grade lead-free brass. Zero synthetic gold spray coating.",
    shippingNote: "Ships within 24 hrs from Vinoba Puri, Sultanpur desk. Free delivery across Awadh & India.",
    variants: [
      { id: "thali-10", label: "Standard (10 inch)", price: 1499, mrp: 2199, inStock: true },
      { id: "thali-12", label: "Grand Festive (12 inch)", price: 1999, mrp: 2899, inStock: true }
    ],
    reviews: [
      {
        id: "r1",
        author: "Priya Srivastava",
        city: "Gomti Nagar, Lucknow",
        rating: 5,
        date: "14 Nov 2026",
        comment: "Weight aur finishing dono ekdum showroom quality hain. Diya aur ghanti ki awaaz bahut shuddh hai."
      },
      {
        id: "r2",
        author: "Raghavendra Mishra",
        city: "Faizabad, Ayodhya",
        rating: 5,
        date: "02 Dec 2026",
        comment: "Gifted this to my parents for Griha Pravesh. Everyone loved the traditional lotus carving and linen gift box."
      }
    ]
  },
  {
    slug: "ayodhya-clay-deepotsav-box",
    id: "prod-clay-02",
    name: "Ayodhya Deepotsav Clay Diya Pack",
    hindiName: "अयोध्या मिट्टी दीपोत्सव दीया सेट",
    category: "Diya & Lighting",
    origin: "Saryu Belt Potter Families",
    badge: "Artisan Made",
    image: "/images/prod-clay-diyas.jpg",
    rating: 4.9,
    reviewsCount: 248,
    featured: true,
    shortDescription:
      "Hand-thrown kiln-fired earthen terracotta diyas from Ayodhya paired with pure organic cotton wicks and cold-pressed mustard lamp oil.",
    description: [
      "Directly supporting traditional kumhar families along the Saryu ghats in Ayodhya, every diya is shaped by hand on a wooden wheel and naturally sun-dried before firing.",
      "Perfect for Diwali, Dev Deepawali, Purnima Sandhya, and serene balcony or doorstep lighting."
    ],
    whatsInside: [
      "51 Handcrafted Unpainted Terracotta Diyas",
      "100 Organic Hand-Rolled Cotton Wicks (Batti)",
      "200 ml Pure Lamp Oil (Cow Ghee Blend option)",
      "Eco-safe honeycomb kraft storage box"
    ],
    howToUse: [
      "Soak terracotta diyas in clean water for 30 minutes before first lighting to absorb less oil.",
      "Dry briefly, place cotton batti, fill with pure ghee or til oil, and light at twilight."
    ],
    purityNote: "100% natural river-bed clay — zero chemical glazes or synthetic paint.",
    shippingNote: "Double-cushioned honeycomb packaging with breakage replacement guarantee.",
    variants: [
      { id: "clay-51", label: "Pack of 51 Diyas + Wicks", price: 349, mrp: 499, inStock: true },
      { id: "clay-108", label: "Grand Pack of 108 Diyas", price: 649, mrp: 949, inStock: true }
    ],
    reviews: [
      {
        id: "r3",
        author: "Anjali Verma",
        city: "Indira Nagar, Lucknow",
        rating: 5,
        date: "20 Nov 2026",
        comment: "Ek bhi diya toot kar nahi aaya aur oil bhi bahut kam laga. Truly feels like Ayodhya Deepotsav at home."
      }
    ]
  },
  {
    slug: "sandalwood-mogra-dhoop",
    id: "prod-dhoop-03",
    name: "Pure Chandan & Mogra Dhoop Combo",
    hindiName: "शुद्ध चंदन एवं मोगरा धूप संग्रह",
    category: "Dhoop & Agarbatti",
    origin: "Kannauj Perfume Tradition",
    badge: "Charcoal-Free",
    image: "/images/prod-dhoop-agarbatti.jpg",
    rating: 4.8,
    reviewsCount: 412,
    featured: true,
    shortDescription:
      "Hand-rolled zero-charcoal temple flower dhoop cones and natural sticks infused with Kannauj mogra attar, Mysuru sandalwood, and cow ghee.",
    description: [
      "Created using repurposed temple marigolds, pure wood resins, and authentic Kannauj floral oils, our dhoop fills your home with the gentle sacred fragrance of morning darshan — never harsh chemical smoke.",
      "Packaged inside reusable kraft canisters with a small hammered brass cone holder included."
    ],
    whatsInside: [
      "40 Hand-rolled Sandalwood Dhoop Cones",
      "40 Mogra Blossom Incense Sticks",
      "1 Mini Brass Dhoop Stand",
      "Natural Cotton Storage Pouch"
    ],
    howToUse: [
      "Light the tip gently until glowing; extinguish the flame softly and rest on the brass stand.",
      "Keep on a heat-safe surface away from curtains in a well-ventilated prayer room."
    ],
    purityNote: "0% charcoal, 0% synthetic phthalates, 100% recycled floral petals & pure resins.",
    shippingNote: "Ships within 24 hrs. Free delivery across Awadh & India.",
    variants: [
      { id: "dhoop-combo", label: "Combo Box (80 units)", price: 399, mrp: 549, inStock: true },
      { id: "dhoop-family", label: "Family Refill Pack (160 units)", price: 699, mrp: 999, inStock: true }
    ],
    reviews: [
      {
        id: "r4",
        author: "Suresh Tiwari",
        city: "Barabanki",
        rating: 5,
        date: "08 Dec 2026",
        comment: "Bilkul mandir jaisi natural khushboo aati hai aur aankhon me bilkul jalan nahi hoti."
      }
    ]
  },
  {
    slug: "brass-akhand-jyoti-diya",
    id: "prod-diya-04",
    name: "Multi-Tier Brass Aarti Lamp Set",
    hindiName: "पीतल पंच-आरती एवं दीप सेट",
    category: "Diya & Lighting",
    origin: "Ayodhya Potter Collective",
    badge: "Festive Pick",
    image: "/images/prod-diya-set.jpg",
    rating: 4.9,
    reviewsCount: 276,
    featured: true,
    shortDescription:
      "Heavyweight brass Akhand Jyoti oil lamp paired with 12 hand-thrown terracotta festive diyas crafted by Awadh kumhar families.",
    description: [
      "Designed for uninterrupted Navratri, Diwali, and evening Sandhya lighting, the brass Akhand Jyoti features a deep oil reservoir and adjustable cotton-wick nozzle.",
      "Accompanying clay diyas directly support traditional potter households along the Saryu belt in Ayodhya."
    ],
    whatsInside: [
      "1 Pure Brass Akhand Jyoti Diya",
      "12 Handcrafted Unpainted Terracotta Diyas",
      "1 Pack Pure Organic Cotton Batti (100 wicks)"
    ],
    howToUse: [
      "Soak terracotta diyas in clean water for 30 minutes before first lighting to absorb less oil.",
      "Fill Akhand Jyoti with pure cow ghee or cold-pressed sesame (til) oil."
    ],
    purityNote: "Solid brass lamp + kiln-fired lead-free natural river clay diyas.",
    shippingNote: "Crack-safe corrugated honeycomb packaging.",
    variants: [
      { id: "diya-std", label: "1 Brass + 12 Clay Diyas", price: 699, mrp: 999, inStock: true },
      { id: "diya-fest", label: "2 Brass + 24 Clay Diyas", price: 1199, mrp: 1699, inStock: true }
    ],
    reviews: [
      {
        id: "r5",
        author: "Meenakshi Pandey",
        city: "Ayodhya",
        rating: 5,
        date: "29 Nov 2026",
        comment: "Navratri me poora 9 din badi shanti se jali. Packaging bhi bahut mazboot thi."
      }
    ]
  },
  {
    slug: "nepal-rudraksha-japa-mala",
    id: "prod-mala-05",
    name: "5-Mukhi Rudraksha Japa Mala (108 Beads)",
    hindiName: "पंचमुखी रुद्राक्ष जप माला",
    category: "Rudraksha & Mala",
    origin: "Authentic Himalayan Origin",
    badge: "Lab Certified",
    image: "/images/prod-rudraksha-mala.jpg",
    rating: 4.9,
    reviewsCount: 229,
    featured: true,
    shortDescription:
      "Hand-knotted 108+1 bead Five-Mukhi natural Rudraksha mala housed inside a fragrant carved sandalwood keepsake box.",
    description: [
      "Revered for mental steadiness, quiet focus, and devotional japa, each 8 mm bead is naturally sourced, carefully inspected for clear five-faced mukhis, and hand-knotted on durable sacred silk thread.",
      "Presented in a finely carved wooden box with an authenticity certificate and simple mantra guide."
    ],
    whatsInside: [
      "1 Hand-knotted 108+1 Bead 5-Mukhi Rudraksha Mala",
      "1 Carved Wooden Keepsake Box",
      "Authenticity & Bead-Care Card"
    ],
    howToUse: [
      "Ideal for daily Om Namah Shivaya, Gayatri, or Ram Naam japa inside a cotton gomukhi bag.",
      "Avoid soaps or perfumes when wearing; lightly oil with sesame oil once a year."
    ],
    purityNote: "100% genuine un-dyed natural seeds, individually X-ray verified for authenticity.",
    shippingNote: "Ships insured in velvet-padded box.",
    variants: [
      { id: "mala-8mm", label: "Classic (8 mm beads)", price: 899, mrp: 1399, inStock: true },
      { id: "mala-6mm", label: "Subtle Wear (6 mm beads)", price: 799, mrp: 1199, inStock: true }
    ],
    reviews: [
      {
        id: "r6",
        author: "Vivek Shukla",
        city: "Hazratganj, Lucknow",
        rating: 5,
        date: "11 Dec 2026",
        comment: "Very clean natural beads and proper hand knotting between every bead. Wooden box feels heirloom quality."
      }
    ]
  },
  {
    slug: "vedic-havan-samagri-kit",
    id: "prod-havan-06",
    name: "Complete Vedic Havan Samagri Kit",
    hindiName: "संपूर्ण वैदिक हवन सामग्री किट",
    category: "Havan & Samagri",
    origin: "Naimisharanya Herbal Guild",
    badge: "Pure Herbs",
    image: "/images/prod-havan-samagri.jpg",
    rating: 4.8,
    reviewsCount: 163,
    shortDescription:
      "All-in-one eco-pure Havan kit with hammered copper havan kund, brass aachmani spoon, aromatic herbal blend, bhimseni camphor, and mango samidha.",
    description: [
      "Curated in consultation with traditional pandits in Naimisharanya and Ayodhya, our Havan kit removes the hassle of searching across multiple shops for authentic herbs and wood.",
      "Formulated with 32 aromatic dried roots, barks, and flowers including guggal, loban, jatamansi, nagarmotha, and dried rose petals."
    ],
    whatsInside: [
      "1 Small Pure Copper Havan Kund (with stand option)",
      "1 Brass Havan Spoon (Sruva)",
      "500g 32-Herb Pure Havan Samagri Pouch",
      "100g Pure Bhimseni Kapur (Camphor)",
      "Bundled Dried Mango Samidha Sticks"
    ],
    howToUse: [
      "Arrange mango samidha neatly inside the kund, ignite gently with bhimseni camphor and cow ghee.",
      "Offer small pinches of herbal samagri alongside each sacred ahuti mantra."
    ],
    purityNote: "Zero artificial perfume sprays, sawdust fillers, or paraffin wax.",
    shippingNote: "Ships neatly packed in moisture-sealed linen pouches.",
    variants: [
      { id: "havan-refill", label: "Samagri Refill Kit (No Kund)", price: 449, mrp: 649, inStock: true },
      { id: "havan-full", label: "Complete Kit + Copper Kund", price: 1299, mrp: 1849, inStock: true }
    ],
    reviews: [
      {
        id: "r7",
        author: "Dr. Nandini Dubey",
        city: "Aliganj, Lucknow",
        rating: 5,
        date: "04 Dec 2026",
        comment: "Used this for Satyanarayan katha at home. The herbal aroma stayed soothing for hours."
      }
    ]
  },
  {
    slug: "copper-kalash-gangajal-set",
    id: "prod-kalash-07",
    name: "Hammered Copper Kalash & Gangajal Set",
    hindiName: "तांबा कलश एवं पावन गंगाजल सेट",
    category: "Sacred Vessels",
    origin: "Kashi & Awadh Craft Guild",
    image: "/images/prod-gangajal-copper.jpg",
    rating: 4.9,
    reviewsCount: 185,
    shortDescription:
      "Pure hammered copper Kalash paired with tamper-sealed brass flask of sacred Gangajal collected thoughtfully from upper Himalayan Rishikesh streams.",
    description: [
      "Essential for daily Surya Arghya, Griha Pravesh, and festive kalash sthapana, our thick-gauge copper kalash carries timeless artisan dimple hammering.",
      "Paired with clean, untouched sacred Gangajal sealed without preservatives in an elegant reusable brass-finish vessel."
    ],
    whatsInside: [
      "1 Heavy Hammered Pure Copper Kalash (750 ml)",
      "1 Sealed Brass Bottle of Sacred Gangajal (250 ml)"
    ],
    howToUse: [
      "Fill kalash each morning with clean water for Surya Arghya or Shiv abhishek.",
      "Use drops of Gangajal to purify the pooja altar and festive sankalp."
    ],
    purityNote: "99.7% pure copper vessel; naturally bottled Gangajal.",
    shippingNote: "Leak-proof sealed transit packing.",
    variants: [
      { id: "kalash-std", label: "Kalash 750ml + Gangajal 250ml", price: 749, mrp: 1099, inStock: true },
      { id: "kalash-lg", label: "Kalash 1L + Gangajal 500ml", price: 1049, mrp: 1499, inStock: true }
    ],
    reviews: [
      {
        id: "r8",
        author: "Harish Chandra",
        city: "Sitapur",
        rating: 5,
        date: "17 Nov 2026",
        comment: "Thick copper kalash — bilkul asli weight hai. Bahut shuddh lagta hai mandir me."
      }
    ]
  },
  {
    slug: "ramcharitmanas-silk-edition",
    id: "prod-book-08",
    name: "Silk-Bound Ramcharitmanas & Rehal Set",
    hindiName: "रेशमी श्रीरामचरितमानस एवं लकड़ी रेहल",
    category: "Scriptures",
    origin: "Awadh Heritage Press",
    badge: "Gift Favorite",
    image: "/images/prod-gita-book.jpg",
    rating: 5.0,
    reviewsCount: 142,
    shortDescription:
      "Hardbound crimson raw-silk edition of Goswami Tulsidas's Shri Ramcharitmanas with clear Hindi-Awadhi bhavarth and carved rosewood rehal stand.",
    description: [
      "Printed on warm anti-glare cream archival paper with generous eye-friendly Devanagari typography, this treasured edition is crafted for peaceful daily paath across generations.",
      "Accompanied by a sturdy folding rosewood rehal stand so the sacred scripture always rests with honour."
    ],
    whatsInside: [
      "1 Hardbound Silk-Cloth Ramcharitmanas (Large Font with Bhavarth)",
      "1 Hand-carved Folding Rosewood Rehal Stand",
      "1 Woven Crimson Bookmark Ribbon & Cotton Cover"
    ],
    howToUse: [
      "Wrap in clean cloth when not reading and keep on a respectful high shelf or altar.",
      "Read one chaupai sequence calmly each morning after lighting a diya."
    ],
    purityNote: "Archival acid-free cream paper with stitched binding built to last decades.",
    shippingNote: "Wrapped carefully in protective cotton cloth inside hard box.",
    variants: [
      { id: "book-std", label: "Scripture Only (Silk Bound)", price: 799, mrp: 1099, inStock: true },
      { id: "book-rehal", label: "Scripture + Rosewood Rehal Stand", price: 1399, mrp: 1999, inStock: true }
    ],
    reviews: [
      {
        id: "r9",
        author: "Sunita Bajpai",
        city: "Ayodhya",
        rating: 5,
        date: "09 Dec 2026",
        comment: "Font size itna saaf aur bada hai ki meri maa bina chashme ke aaram se paath kar paati hain. Bahut sundar edition!"
      }
    ]
  }
];

export const productCategories = [
  "All",
  "Pooja Thali",
  "Dhoop & Agarbatti",
  "Diya & Lighting",
  "Rudraksha & Mala",
  "Havan & Samagri",
  "Sacred Vessels",
  "Scriptures"
] as const;

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
