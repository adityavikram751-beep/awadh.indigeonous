import { BlogPost } from "@/lib/types";

export const blogCategories = [
  "All",
  "Pilgrimage",
  "Rituals & Aarti",
  "Heritage",
  "Home Mandir",
  "Scriptures",
  "Wellness & Purity",
] as const;

export const blogPosts: BlogPost[] = [
  {
    slug: "morning-parikrama-ayodhya-dham",
    title: "A Dawn Pilgrim’s Guide to Ayodhya Dham",
    hindiTitle: "अयोध्या धाम प्रातःकाल दर्शन एवं परिक्रमा मार्गदर्शिका",
    category: "Pilgrimage",
    author: "Acharya Raghvendra Shukla",
    authorRole: "Awadh Heritage Guide, Ayodhya",
    publishedDate: "14 Dec 2026",
    readTime: "6 min read",
    image: "/images/hero-ayodhya.jpg",
    featured: true,
    excerpt:
      "Plan a calm, deeply fulfilling morning in Ayodhya — beginning with Hanuman Garhi’s blessings, Shri Ram Janmabhoomi darshan, Kanak Bhawan bhajans, and Saryu ghat.",
    quote: {
      text: "When the first saffron light touches the pink sandstone shikharas along Saryu, hurry dissolves into quiet gratitude.",
      attribution: "Awadh Pilgrim Chronicle",
    },
    sections: [
      {
        heading: "1. Begin at Sunrise Along the Saryu Ghat",
        paragraphs: [
          "Ayodhya wakes gently. Arriving near Naya Ghat or Ram Ki Paidi before 6:00 AM rewards you with cool river air, temple conches carried over calm water, and glowing rows of earthen diyas left from dawn prayers.",
          "Offer a simple handful of river water in remembrance of ancestors before walking calmly inward toward the old town’s heritage lanes.",
        ],
      },
      {
        heading: "2. Seek Blessings First at Shri Hanuman Garhi",
        paragraphs: [
          "Every Awadhi family honours the timeless custom of visiting Sankatmochan Shri Hanuman Ji before entering Ram Kot. Ascending the 76 broad stone steps early in the morning allows you to experience Mangala or Shringar Aarti without midday rush.",
          "Pause for a quiet moment facing the fort-style gateway and listen to the echoing Hanuman Chalisa.",
        ],
        bulletPoints: [
          "Arrive before 7:00 AM on Tuesdays and Saturdays.",
          "Keep prasad tucked safely inside your cloth bag near the outer stairs.",
          "Enjoy fresh desi-ghee besan laddoos from heritage temple stalls.",
        ],
      },
      {
        heading: "3. Darshan at Shri Ram Janmabhoomi & Kanak Bhawan",
        paragraphs: [
          "Deposit phones and smartwatches neatly at the free pilgrim locker counter so you walk into the sandstone mandap completely unhurried. Inside, admire the exquisite floral medallions and sculpted pillars built without iron or steel.",
          "From Ram Kot, walk five serene minutes to Kanak Bhawan. Sitting inside its pale-ochre scalloped courtyard during late morning bhajans reveals the poetic warmth of Awadh.",
        ],
      },
    ],
    takeaways: [
      "Start around 5:45 AM to experience Ayodhya calmly with minimal queues.",
      "Follow the traditional order: Saryu Ghat → Hanuman Garhi → Ram Janmabhoomi → Kanak Bhawan.",
      "Wear modest cotton attire and keep comfortable slip-on footwear for temple stands.",
      "Remember Kanak Bhawan closes briefly in the afternoon (11:30 AM – 4:30 PM).",
    ],
    relatedProductSlugs: [
      "ayodhya-clay-deepotsav-box",
      "ayodhya-brass-pooja-thali",
      "ramcharitmanas-silk-edition",
    ],
  },
  {
    slug: "significance-of-saryu-sandhya-aarti",
    title: "Why Saryu Sandhya Aarti Moves Every Heart in Awadh",
    hindiTitle: "सरयू संध्या आरती का आध्यात्मिक एवं सांस्कृतिक महत्व",
    category: "Rituals & Aarti",
    author: "Dr. Meenakshi Tripathi",
    authorRole: "Cultural Researcher, Lucknow",
    publishedDate: "09 Dec 2026",
    readTime: "5 min read",
    image: "/images/event-saryu-aarti.jpg",
    excerpt:
      "More than a visual spectacle, the evening multi-tiered brass lamp aarti on the banks of the Saryu connects sound, fire, water, and collective stillness.",
    quote: {
      text: "Aarti is not merely waving a lamp; it is turning the restlessness of a full day toward one steady flame.",
      attribution: "Traditional Vaishnava Commentary",
    },
    sections: [
      {
        heading: "The Five Sacred Elements at Dusk",
        paragraphs: [
          "As twilight deepens over Ram Ki Paidi, eleven Vedic acharyas lift gleaming multi-tiered brass camphor lamps in synchronized rhythm. Every element of nature participates: earth through stone ghats and clay diyas, water through the flowing Saryu, fire through camphor flames, air through incense curls, and ether through resonant conch sound.",
        ],
      },
      {
        heading: "Why Families Gather for Deepdaan",
        paragraphs: [
          "Setting a biodegradable leaf diya afloat on the river is an act of silent gratitude — letting go of anxiety and offering warmth to the world. Across Awadh, families often perform Deepdaan on Purnima, birthdays, or in loving memory of elders.",
        ],
        bulletPoints: [
          "Always choose unpainted clay or stitched sal-leaf diyas to keep the river pure.",
          "Avoid plastic ribbons or synthetic foil offerings.",
          "Arrive 20 minutes early to find calm stepped seating facing the lamps.",
        ],
      },
    ],
    takeaways: [
      "Sandhya Aarti begins around 6:20 PM daily (slightly earlier in peak winter).",
      "Eco-friendly leaf diyas preserve the sanctity and ecology of the Saryu.",
      "Bringing a small cotton shawl makes winter evenings along the steps comfortable.",
    ],
    relatedProductSlugs: [
      "brass-akhand-jyoti-diya",
      "sandalwood-mogra-dhoop",
      "ayodhya-clay-deepotsav-box",
    ],
  },
  {
    slug: "story-of-naimisharanya-chakra-tirtha",
    title: "Naimisharanya: Where 88,000 Sages Preserved the Puranas",
    hindiTitle: "नैमिषारण्य चक्र तीर्थ: अठासी हजार ऋषियों की पावन तपोभूमि",
    category: "Heritage",
    author: "Pt. Harishankar Bajpai",
    authorRole: "Vedic Scholar, Sitapur",
    publishedDate: "02 Dec 2026",
    readTime: "7 min read",
    image: "/images/temple-naimisharanya.jpg",
    excerpt:
      "Journey just two hours northwest of Lucknow to discover the tranquil circular Chakra Tirtha, ancient banyan groves, and timeless stories of Maharshi Vyas.",
    quote: {
      text: "Even amidst turbulent ages, sacred silence waits beneath the ancient banyans of Naimisharanya.",
      attribution: "Vayu Purana Tradition",
    },
    sections: [
      {
        heading: "The Legend of the Manomaya Chakra",
        paragraphs: [
          "According to Puranic lore, when sages sought a sanctuary where spiritual study could continue undisturbed by Kaliyuga, Lord Brahma released a mind-born discus (Manomaya Chakra). Wherever its rim came to rest on earth became Naimisharanya — literally, the forest where the rim fell.",
          "That sacred depression today forms the mirror-like circular tank of Chakra Tirtha, ringed by weathered sandstone steps and glowing evening oil lamps.",
        ],
      },
      {
        heading: "A Quiet Circuit Worth Taking Slowly",
        paragraphs: [
          "Unlike bustling metropolitan temples, Naimisharanya rewards unhurried walking. Pair a dawn visit to Chakra Tirtha with prayers at Maa Lalita Devi Shakti Peeth, quiet contemplation at Vyas Gaddi, and the nearby Gomti riverbank.",
        ],
        bulletPoints: [
          "Distance from Lucknow: approx. 95 km (2 hours via Sitapur–Sandila highway).",
          "Ideal day trip season: October through March.",
          "Most sacred dates: Somvati Amavasya and Phalguna 84 Kosi Parikrama.",
        ],
      },
    ],
    takeaways: [
      "Naimisharanya is revered as the birthplace of oral Puranic storytelling.",
      "Combine Chakra Tirtha, Lalita Devi, and Vyas Gaddi into one peaceful half-day itinerary.",
      "Carry drinking water and simple cotton offerings from local temple stalls.",
    ],
    relatedProductSlugs: [
      "vedic-havan-samagri-kit",
      "copper-kalash-gangajal-set",
      "nepal-rudraksha-japa-mala",
    ],
  },
  {
    slug: "how-to-set-up-sacred-home-mandir",
    title: "Creating a Calm, Vastu-Balanced Home Mandir",
    hindiTitle: "घर में शांत एवं वास्तु-सम्मत पूजा स्थान कैसे सजाएं",
    category: "Home Mandir",
    author: "Ananya Verma",
    authorRole: "Heritage Living & Interior Writer, Lucknow",
    publishedDate: "24 Nov 2026",
    readTime: "5 min read",
    image: "/images/prod-dhoop-agarbatti.jpg",
    excerpt:
      "Simple, thoughtful principles for placing your altar, choosing natural brass and earthen elements, and keeping daily prayer smoke-free and deeply peaceful.",
    sections: [
      {
        heading: "Light, Direction & Simplicity",
        paragraphs: [
          "Traditional Vastu Shastra prefers the Northeast corner (Ishan Kon) for the home mandir, welcoming gentle morning sunlight. Even in a compact apartment, a clean wooden shelf mounted at eye level while seated brings remarkable calm.",
          "Keep the altar uncluttered. A handful of loved sacred icons, one solid brass diya, a small copper kalash, and fresh flowers carry far more presence than crowded plastic decorations.",
        ],
      },
      {
        heading: "Why Charcoal-Free Dhoop Matters Indoors",
        paragraphs: [
          "Many mass-market incense sticks rely on charcoal dust and synthetic chemical perfumes that leave heavy indoor smoke. Choosing hand-rolled dhoop crafted from recycled temple marigolds, sandalwood shavings, and cow ghee creates a gentle devotional fragrance safe for elders and children.",
        ],
        bulletPoints: [
          "Use natural unbleached cotton battis with pure ghee or sesame oil.",
          "Place a small brass bell (ghanti) on the left side of the chowki.",
          "Clean brassware weekly with lemon and soft cotton rather than harsh chemicals.",
        ],
      },
    ],
    takeaways: [
      "Face east or north while offering morning prayers for serene natural light.",
      "Choose solid brass, copper, and terracotta over painted plastic accessories.",
      "Switch to charcoal-free flower dhoop for clean indoor air quality.",
    ],
    relatedProductSlugs: [
      "sandalwood-mogra-dhoop",
      "ayodhya-brass-pooja-thali",
      "copper-kalash-gangajal-set",
    ],
  },
  {
    slug: "understanding-ramcharitmanas-awadhi-tradition",
    title: "Living Wisdom of Ramcharitmanas in Everyday Awadhi Homes",
    hindiTitle: "रामचरितमानस की चौपाइयाँ और गृहस्थ जीवन की मर्यादा",
    category: "Scriptures",
    author: "Prof. Devendra Narayan Tiwari",
    authorRole: "Awadhi Literature Scholar",
    publishedDate: "16 Nov 2026",
    readTime: "6 min read",
    image: "/images/event-katha.jpg",
    excerpt:
      "Why Goswami Tulsidas composed his timeless epic in gentle spoken Awadhi — and how reading just five chaupais each morning anchors modern family life.",
    quote: {
      text: "परहित सरिस धर्म नहिं भाई — There is no higher dharma than serving the wellbeing of others.",
      attribution: "Goswami Tulsidas, Shri Ramcharitmanas",
    },
    sections: [
      {
        heading: "Poetry Written for Every Household",
        paragraphs: [
          "When Goswami Tulsidas began composing the Ramcharitmanas in Ayodhya, he chose the melodic spoken Awadhi of everyday farmers, mothers, and artisans — bringing sublime Vedantic philosophy right into the courtyard.",
          "That is why five centuries later, lines from Sundar Kand and Bal Kand are sung naturally during weddings, new beginnings, and moments of seeking courage.",
        ],
      },
      {
        heading: "Building a Gentle Daily Paath Habit",
        paragraphs: [
          "You do not need an entire hour to benefit from scripture. Place a large-font edition on a sturdy wooden rehal stand, light a small diya, and read just one doha and five chaupais aloud each morning with curiosity.",
        ],
      },
    ],
    takeaways: [
      "Ramcharitmanas transforms complex philosophy into affectionate household wisdom.",
      "Always rest sacred scriptures respectfully on a wooden rehal or clean cotton cloth.",
      "Reading five minutes daily builds lasting inner steadiness.",
    ],
    relatedProductSlugs: [
      "ramcharitmanas-silk-edition",
      "nepal-rudraksha-japa-mala",
      "brass-akhand-jyoti-diya",
    ],
  },
  {
    slug: "purity-behind-copper-kalash-rudraksha",
    title: "Copper Kalash, Tulsi & Rudraksha: Pure Elements of Daily Sadhana",
    hindiTitle: "तांबा कलश, तुलसी एवं रुद्राक्ष: दैनिक साधना के पावन आधार",
    category: "Wellness & Purity",
    author: "Dr. Nandini Dubey",
    authorRole: "Ayurveda & Traditional Wellness Advisor",
    publishedDate: "08 Nov 2026",
    readTime: "4 min read",
    image: "/images/prod-gangajal-copper.jpg",
    excerpt:
      "A grounded look at why Indian households have prized hammered copper vessels, fresh tulsi leaves, and authentic five-mukhi rudraksha beads for centuries.",
    sections: [
      {
        heading: "The Grace of Pure Copper (Tamra Patra)",
        paragraphs: [
          "Used both for Surya Arghya and morning drinking water (tamra jal), pure copper has been cherished in Ayurveda for its gentle purifying qualities. Unlike thin decorative pots, a heavy-gauge hammered kalash lasts generations and develops a dignified rose-gold lustre.",
        ],
      },
      {
        heading: "Choosing Authentic Five-Mukhi Rudraksha",
        paragraphs: [
          "True natural Rudraksha beads are un-dyed seeds with distinct organic lines (mukhis) running cleanly from head to tail. Pairing a 108-bead hand-knotted mala with calm breath-paced mantra repetition naturally slows the nervous system and improves concentration.",
        ],
      },
    ],
    takeaways: [
      "Wash copper kalash gently with lemon and salt paste — never abrasive steel wool.",
      "Store Rudraksha malas inside breathable wooden boxes away from chemical perfumes.",
      "Always prefer naturally verified seeds over glossy painted beads.",
    ],
    relatedProductSlugs: [
      "copper-kalash-gangajal-set",
      "nepal-rudraksha-japa-mala",
      "vedic-havan-samagri-kit",
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
