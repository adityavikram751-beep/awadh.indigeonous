import { TempleEvent } from "@/lib/types";

export const events: TempleEvent[] = [
  {
    slug: "saryu-sandhya-maha-aarti",
    title: "Saryu Sandhya Maha Aarti & Deepdaan",
    hindiTitle: "सरयू संध्या महाआरती एवं दीपदान",
    category: "Aarti",
    city: "Ayodhya",
    venue: "Ram Ki Paidi, Naya Ghat, Ayodhya",
    dateISO: "2026-12-26",
    displayDate: "26 Dec 2026",
    timeRange: "5:45 PM – 7:30 PM",
    image: "/images/event-saryu-aarti.jpg",
    organizer: "Awadh Seva Samiti",
    entryType: "Free Entry",
    spotsLeft: 140,
    featured: true,
    summary:
      "Join hundreds of families on the sandstone steps of Saryu for synchronized brass-lamp Maha Aarti, Vedic chanting, and biodegradable leaf-diya offerings.",
    description: [
      "Every Purnima and auspicious Saturday evening, the tranquil waters of the Saryu glow with thousands of floating earthen lamps. Led by eleven trained Vedic acharyas, the Sandhya Maha Aarti resonates with conch shells, rhythmic cymbals, and sacred stotrams.",
      "Devotees registering in advance receive reserved riverside seating steps and a complimentary eco-friendly Deepdaan leaf basket prepared by local Ayodhya women artisans."
    ],
    schedule: [
      { time: "5:45 PM", activity: "Arrival & distribution of eco-friendly Deepdaan baskets" },
      { time: "6:05 PM", activity: "Shankhnaad & Saryu Vandana recitation" },
      { time: "6:20 PM", activity: "Grand 11-lamp synchronized Maha Aarti" },
      { time: "6:50 PM", activity: "Collective Deepdaan floating ceremony & prasad" }
    ],
    highlights: [
      "Complimentary reserved ghat seating for registered families",
      "Eco-friendly clay & leaf diyas (plastic-free river seva)",
      "Live classical flute recital before Aarti"
    ]
  },
  {
    slug: "ayodhya-deepotsav-utsav",
    title: "Awadh Deepotsav Cultural & Lamp Festival",
    hindiTitle: "अवध दीपोत्सव महापर्व",
    category: "Festival",
    city: "Ayodhya",
    venue: "Ram Ki Paidi & Saryu Ghats, Ayodhya",
    dateISO: "2027-01-14",
    displayDate: "14 Jan 2027",
    timeRange: "4:30 PM – 9:30 PM",
    image: "/images/event-deepotsav.jpg",
    organizer: "Awadh Heritage Cultural Trust",
    entryType: "Pass Required",
    spotsLeft: 65,
    featured: true,
    summary:
      "Witness golden reflections across the riverfront with classical Awadhi dance, heritage lamp-lighting, and traditional bhajan sandhya celebrating Uttarayan.",
    description: [
      "Bringing together artisans, kumhars (potters), musicians, and devotees from every district of Awadh, this special Makar Sankranti Deepotsav honours light, gratitude, and seasonal harvest.",
      "Volunteers will carefully arrange over 51,000 mustard-oil clay diyas crafted by families from Ayodhya and Barabanki along the river promenade."
    ],
    schedule: [
      { time: "4:30 PM", activity: "Traditional Awadhi Sohar & folk music welcome" },
      { time: "5:30 PM", activity: "Lighting of 51,000 clay diyas along ghats" },
      { time: "6:45 PM", activity: "Grand Saryu Maha Aarti & devotional concert" },
      { time: "8:15 PM", activity: "Warm khichdi & til-gud prasad distribution" }
    ],
    highlights: [
      "Supports 120+ local Awadh potter families",
      "Traditional til-gud & Makar Sankranti prasad",
      "Family-friendly viewing zones with senior assistance"
    ]
  },
  {
    slug: "shrimad-ram-katha-lucknow",
    title: "Sapta-Divasiya Shri Ram Katha & Satsang",
    hindiTitle: "सप्त-दिवसीय श्री राम कथा एवं सत्संग",
    category: "Katha",
    city: "Lucknow",
    venue: "Gomti Nagar Vedic Mandap, Lucknow",
    dateISO: "2027-01-03",
    displayDate: "03 Jan – 09 Jan 2027",
    timeRange: "3:30 PM – 6:45 PM",
    image: "/images/event-katha.jpg",
    organizer: "Awadh Katha Parivar",
    entryType: "Free Entry",
    spotsLeft: 210,
    featured: true,
    summary:
      "Seven serene afternoons exploring timeless values of family harmony, dharma, and quiet devotion from Goswami Tulsidas's Ramcharitmanas in Awadhi & Hindi.",
    description: [
      "Hosted in a serene, marigold-adorned open pavilion in Gomti Nagar, this seven-day Ram Katha brings together scholars, musicians, and everyday families for reflective storytelling.",
      "Each session blends lucid verses from the Ramcharitmanas with practical reflections for modern household life, concluding with collective aarti and light sattvik prasad."
    ],
    schedule: [
      { time: "3:30 PM", activity: "Traditional mangalacharan & bhajan sandhya" },
      { time: "4:00 PM", activity: "Shri Ram Katha pravachan (Awadhi & Hindi)" },
      { time: "6:15 PM", activity: "Collective Ramayan Aarti & prasad distribution" }
    ],
    highlights: [
      "Free printed Awadhi-Hindi doha booklet for attendees",
      "Comfortable chair seating for senior citizens",
      "Daily sattvik tea & seasonal prasad seva"
    ]
  },
  {
    slug: "naimisharanya-chakra-parikrama",
    title: "Naimisharanya Purnima Sacred Parikrama",
    hindiTitle: "नैमिषारण्य पूर्णिमा पावन परिक्रमा",
    category: "Parikrama",
    city: "Naimisharanya",
    venue: "Chakra Tirtha Main Ghat, Naimisharanya",
    dateISO: "2027-01-22",
    displayDate: "22 Jan 2027",
    timeRange: "5:00 AM – 11:30 AM",
    image: "/images/temple-naimisharanya.jpg",
    organizer: "Naimisharanya Teerth Sewa",
    entryType: "Free Entry",
    spotsLeft: 95,
    featured: true,
    summary:
      "A guided dawn pilgrimage walk connecting Chakra Tirtha, Lalita Devi Shakti Peeth, Vyas Gaddi, and the quiet banyan groves of Sitapur.",
    description: [
      "Experience the serene morning mist of Awadh's ancient forest sanctuary on a thoughtfully paced 6 km guided parikrama. Local heritage guides share stories from the Puranas at each shrine.",
      "Dedicated hydration counters, resting shade stops, and sattvik breakfast are arranged for all registered pilgrims."
    ],
    schedule: [
      { time: "5:00 AM", activity: "Sankalp & Chakra Tirtha morning darshan" },
      { time: "6:15 AM", activity: "Guided walk to Maa Lalita Devi Shakti Peeth" },
      { time: "8:00 AM", activity: "Vyas Gaddi visit & short Puranic discourse" },
      { time: "10:15 AM", activity: "Return & sattvik breakfast prasad" }
    ],
    highlights: [
      "Guided cultural & historical commentary",
      "Dedicated medical & hydration support vehicle",
      "Sattvik morning prasad included"
    ]
  },
  {
    slug: "barabanki-mahashivratri-rudrabhishek",
    title: "Samuhik Rudrabhishek & Maha Shivratri Jagran",
    hindiTitle: "सामूहिक रुद्राभिषेक एवं महाशिवरात्रि जागरण",
    category: "Seva",
    city: "Barabanki",
    venue: "Shri Lodheshwar Mahadev Courtyard, Barabanki",
    dateISO: "2027-03-06",
    displayDate: "06 Mar 2027",
    timeRange: "6:00 AM – 9:00 PM",
    image: "/images/temple-lodheshwar.jpg",
    organizer: "Mahadeva Bhakt Mandal",
    entryType: "Donation Seva",
    spotsLeft: 48,
    summary:
      "Participate in traditional Vedic Rudrabhishek with pure Saryu jal, raw milk, and fresh belpatra offered collectively for family wellbeing.",
    description: [
      "Designed so families who cannot bring full ritual kits can participate effortlessly, every registered household receives a freshly prepared pooja thali with bilva leaves, gangajal, honey, and bhasma."
    ],
    schedule: [
      { time: "6:00 AM", activity: "First prahar Rudrabhishek & sankalp" },
      { time: "10:30 AM", activity: "Second collective family Rudrabhishek" },
      { time: "6:30 PM", activity: "Evening Bholenath shringar & maha aarti" }
    ],
    highlights: [
      "Complete eco-pure Rudrabhishek samagri provided",
      "Guided step-by-step chanting by Vedic pandits",
      "Proceeds support rural annakshetra & water seva"
    ]
  },
  {
    slug: "chandrika-devi-navratri-archana",
    title: "Navratri Chunri Yatra & Kanya Pujan",
    hindiTitle: "नवरात्रि चुनरी यात्रा एवं कन्या पूजन",
    category: "Festival",
    city: "Lucknow",
    venue: "Maa Chandrika Devi Mandir, Bakshi Ka Talab",
    dateISO: "2027-04-08",
    displayDate: "08 Apr 2027",
    timeRange: "7:00 AM – 1:00 PM",
    image: "/images/temple-chandrika-devi.jpg",
    organizer: "Awadh Shakti Seva Sangh",
    entryType: "Free Entry",
    spotsLeft: 180,
    summary:
      "Celebrate Chaitra Navratri Ashtami with serene Durga Saptashati chanting, community Chunri offering, and joyful traditional Kanya Pujan.",
    description: [
      "Join Lucknow families beside the Gomti river to celebrate feminine grace, devotion, and community generosity through traditional Ashtami rituals and nutritious meals for children."
    ],
    schedule: [
      { time: "7:00 AM", activity: "Chunri procession & Devi archana" },
      { time: "9:30 AM", activity: "Samuhik Kanya Pujan & gifts distribution" },
      { time: "11:30 AM", activity: "Halwa-chana-puri sattvik bhandara" }
    ],
    highlights: [
      "Traditional Kanya Pujan supporting local schools",
      "Dedicated family seating & floral garland seva",
      "Community bhandara prepared in pure cow ghee"
    ]
  }
];

export function getEventBySlug(slug: string): TempleEvent | undefined {
  return events.find((e) => e.slug === slug);
}
