export interface LiveChannel {
  id: string;
  title: string;
  hindiTitle: string;
  subtitle: string;
  badge: string;
  image: string;
  href: string;
  timingNote: string;
}

export interface SacredVideo {
  id: string;
  youtubeId: string;
  title: string;
  hindiTitle: string;
  category: "Shri Ram" | "Hanuman Ji" | "Mahadev" | "Aarti & Stuti";
  artist: string;
  duration: string;
  thumbnail: string;
  description: string;
}

export const liveChannels: LiveChannel[] = [
  {
    id: "ayodhya-live",
    title: "Shri Ram Lalla Live Darshan",
    hindiTitle: "श्री राम लला लाइव दर्शन (अयोध्या)",
    subtitle: "Watch official Doordarshan National daily Shringar Aarti & live broadcasts from Ayodhya.",
    badge: "Official Live",
    image: "/images/temple-ram-mandir.jpg",
    href: "https://www.youtube.com/@DoordarshanNational/streams",
    timingNote: "Shringar Aarti: 6:15 AM • Rajbhog: 12:00 PM • Sandhya: 7:00 PM",
  },
  {
    id: "ayodhya-search-live",
    title: "Ayodhya Ram Mandir Streams",
    hindiTitle: "राम मंदिर अयोध्या लाइव प्रसारण",
    subtitle: "Browse active real-time darshan streams and festival telecasts from Ram Kot.",
    badge: "LIVE Search",
    image: "/images/hero-ayodhya.jpg",
    href: "https://www.youtube.com/results?search_query=ayodhya+ram+mandir+live+darshan",
    timingNote: "Updated live throughout the day",
  },
  {
    id: "saryu-aarti-live",
    title: "Saryu Ghat Evening Aarti",
    hindiTitle: "सरयू घाट संध्या महाआरती",
    subtitle: "Experience the tranquil evening camphor-lamp aarti and deepdaan along Ram Ki Paidi.",
    badge: "Daily Aarti",
    image: "/images/event-saryu-aarti.jpg",
    href: "https://www.youtube.com/results?search_query=saryu+aarti+ayodhya+live",
    timingNote: "Daily around 6:20 PM IST",
  },
  {
    id: "trust-official",
    title: "Official Teerth Kshetra Portal",
    hindiTitle: "श्री राम जन्मभूमि तीर्थ क्षेत्र",
    subtitle: "Official trust website for verified aarti passes, darshan guidelines, and announcements.",
    badge: "Official Trust",
    image: "/images/temple-kanak-bhawan.jpg",
    href: "https://srjbtkshetra.org",
    timingNote: "Verified temple information & pass booking",
  },
];

export const sacredVideos: SacredVideo[] = [
  {
    id: "hanuman-chalisa",
    youtubeId: "AETFvQonfV8",
    title: "Shree Hanuman Chalisa (Original)",
    hindiTitle: "श्री हनुमान चालीसा",
    category: "Hanuman Ji",
    artist: "Hariharan • Gulshan Kumar (T-Series)",
    duration: "9:42",
    thumbnail: "/images/temple-hanuman-garhi.jpg",
    description:
      "The timeless, beloved rendition of Goswami Tulsidas’s sacred forty verses invoking strength, courage, and quiet devotion.",
  },
  {
    id: "ram-stuti",
    youtubeId: "_nGygyx1UJk",
    title: "Shri Ram Chandra Kripalu Bhajman",
    hindiTitle: "श्री राम स्तुति",
    category: "Shri Ram",
    artist: "Anuradha Paudwal (T-Series)",
    duration: "6:15",
    thumbnail: "/images/temple-ram-mandir.jpg",
    description:
      "Classic morning stuti celebrating the serene grace, compassion, and maryada of Prabhu Shri Ram.",
  },
  {
    id: "ram-aarti",
    youtubeId: "BoOs7cBxd6k",
    title: "Aarti Kije Shri Raghuvar Ji Ki",
    hindiTitle: "श्री राम आरती",
    category: "Aarti & Stuti",
    artist: "Vaishali Samant (T-Series)",
    duration: "5:08",
    thumbnail: "/images/temple-kanak-bhawan.jpg",
    description:
      "Traditional evening Ram Aarti ideal to play alongside your daily diya lighting at home.",
  },
  {
    id: "prabhu-ram-aarti",
    youtubeId: "mI0te6lm3uw",
    title: "Hey Prabhu Ram Teri Aarti Gaaun",
    hindiTitle: "हे प्रभु राम तेरी आरती गाऊँ",
    category: "Shri Ram",
    artist: "Shri Ram Lala Sarkar (T-Series)",
    duration: "5:26",
    thumbnail: "/images/event-katha.jpg",
    description:
      "Soulful devotional offering dedicated to Shri Ram Lalla, bringing the calm warmth of Ayodhya mornings home.",
  },
  {
    id: "mahamrityunjaya-orig",
    youtubeId: "Ydd0cSY3I8s",
    title: "Maha Mrityunjaya Mantra (Original)",
    hindiTitle: "महामृत्युंजय मंत्र",
    category: "Mahadev",
    artist: "Anuradha Paudwal (T-Series)",
    duration: "8:10",
    thumbnail: "/images/temple-lodheshwar.jpg",
    description:
      "Sacred Rigvedic healing chant dedicated to Lord Shiva for inner peace, family wellbeing, and fearless steadiness.",
  },
  {
    id: "mahamrityunjaya-jyotirling",
    youtubeId: "_sAqci2REgw",
    title: "Maha Mrityunjaya Mantra — 12 Jyotirling Darshan",
    hindiTitle: "महामृत्युंजय मंत्र एवं १२ ज्योतिर्लिंग दर्शन",
    category: "Mahadev",
    artist: "Devotional Visual Darshan",
    duration: "11:00",
    thumbnail: "/images/temple-mankameshwar.jpg",
    description:
      "Calm eleven-time recitation accompanied by serene darshan views of the twelve revered Jyotirlingas.",
  },
  {
    id: "mahamrityunjaya-108",
    youtubeId: "qK1O3NQHtvI",
    title: "Maha Mrityunjaya Mantra — 108 Times (With Meaning)",
    hindiTitle: "महामृत्युंजय मंत्र १०८ बार (अर्थ सहित)",
    category: "Aarti & Stuti",
    artist: "Meditative Chant & Subtitles",
    duration: "32:40",
    thumbnail: "/images/temple-naimisharanya.jpg",
    description:
      "Full 108-bead mala recitation with clear meaning — perfect for peaceful morning meditation or Shravan Mondays.",
  },
];

export const videoCategories = ["All", "Shri Ram", "Hanuman Ji", "Mahadev", "Aarti & Stuti"] as const;
