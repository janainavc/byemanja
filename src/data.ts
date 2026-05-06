export interface Package {
  name: string;
  duration: string;
  photos: string;
  price: number;
}

export interface Review {
  rating: number;
  quote: string;
  author: string;
  date: string;
}

export interface PortfolioItem {
  url: string;
  category: string;
}

export interface Photographer {
  id: string;
  name: string;
  specialties: string[];
  city: string;
  pricePerHour: number;
  rating: number;
  image: string;
  heroImage: string;
  availableThisWeek: boolean;
  bio: string;
  stats: {
    experience: string;
    shoots: string;
    languages: string[];
    responseTime: string;
  };
  portfolio: PortfolioItem[];
  packages: Package[];
  reviews: Review[];
  unavailableDates: string[]; // ISO strings
}

export const PHOTOGRAPHERS: Photographer[] = [
  {
    id: "1",
    name: "Elena Vance",
    specialties: ["Portrait", "Fashion"],
    city: "Paris",
    pricePerHour: 150,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Capturing the unspoken narratives of the human face. Elena's work is characterized by its raw emotional depth and minimalist composition, focusing on the interplay of light and shadow.",
    stats: {
      experience: "8 Years",
      shoots: "450+",
      languages: ["English", "French"],
      responseTime: "< 2h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1510673398445-94f476ef2cbc?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1544002315-117ca55a396a?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1521119966527-37d4f901a1db?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1533227268408-a77469542bbe?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1512413316925-fd4b93f31521?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1512413919939-d41ee47353f0?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1509149175003-8d022131975e?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1523419409543-52423719460c?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1523419991360-70e00046d7ac?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1502133480873-144df0dd9588?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1505022663483-546daa1dc83a?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1506891536236-442465250721?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1533034723048-37837078832a?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1512484776495-a09d92e87c3b?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?auto=format&fit=crop&q=80&w=800", category: "Portrait" }
    ],
    packages: [
      { name: "Essential", duration: "1h", photos: "10 edited photos", price: 150 },
      { name: "Story", duration: "3h", photos: "30 edited photos", price: 380 },
      { name: "Full Day", duration: "8h", photos: "80 edited photos", price: 900 },
      { name: "Social Media", duration: "1.5h", photos: "20 photos", price: 200 }
    ],
    reviews: [
      { rating: 5, quote: "Elena has a way of making you feel completely at ease. The results were beyond my expectations.", author: "Clara D.", date: "Feb 2024" },
      { rating: 5, quote: "Pure artistry. She captured moments I didn't even know were happening.", author: "James W.", date: "Jan 2024" }
    ],
    unavailableDates: ["2026-03-25", "2026-03-28"]
  },
  {
    id: "2",
    name: "Julian Thorne",
    specialties: ["Street", "Event"],
    city: "Berlin",
    pricePerHour: 120,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: false,
    bio: "A flâneur with a camera. Julian documents the rhythm of the city, finding beauty in the mundane and the extraordinary in the everyday chaos of urban life.",
    stats: {
      experience: "5 Years",
      shoots: "300+",
      languages: ["English", "German"],
      responseTime: "< 4h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800", category: "Event" },
      { url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800", category: "Event" },
      { url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800", category: "Event" }
    ],
    packages: [
      { name: "Essential", duration: "1h", photos: "15 edited photos", price: 120 },
      { name: "Story", duration: "3h", photos: "40 edited photos", price: 300 },
      { name: "Full Day", duration: "8h", photos: "100 edited photos", price: 750 },
      { name: "Urban Explorer", duration: "2h", photos: "25 photos", price: 220 }
    ],
    reviews: [
      { rating: 5, quote: "Julian's eye for detail is incredible. He caught the soul of Berlin in our shoot.", author: "Hans M.", date: "Mar 2024" }
    ],
    unavailableDates: ["2026-03-23", "2026-03-24", "2026-03-25"]
  },
  {
    id: "3",
    name: "Sofia Mar",
    specialties: ["Wedding", "Portrait"],
    city: "Lisbon",
    pricePerHour: 200,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Specializing in cinematic wedding photography. Sofia captures the quiet, intimate moments of your special day with a timeless, editorial aesthetic.",
    stats: {
      experience: "10 Years",
      shoots: "200+ Weddings",
      languages: ["English", "Portuguese", "Spanish"],
      responseTime: "< 1h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800", category: "Wedding" },
      { url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800", category: "Wedding" },
      { url: "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=800", category: "Wedding" }
    ],
    packages: [
      { name: "Essential", duration: "2h", photos: "20 edited photos", price: 400 },
      { name: "Story", duration: "5h", photos: "60 edited photos", price: 900 },
      { name: "Full Day", duration: "12h", photos: "200 edited photos", price: 2200 },
      { name: "Pre-Wedding", duration: "3h", photos: "30 photos", price: 550 }
    ],
    reviews: [
      { rating: 5, quote: "The most beautiful photos I've ever seen. Sofia is a true professional.", author: "Maria P.", date: "Dec 2023" }
    ],
    unavailableDates: ["2026-03-27", "2026-03-28"]
  },
  {
    id: "4",
    name: "Marcus Chen",
    specialties: ["Fashion", "Portrait"],
    city: "New York",
    pricePerHour: 250,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Cutting-edge fashion photography in the heart of NYC. Marcus works with top agencies to deliver high-concept visual stories.",
    stats: {
      experience: "12 Years",
      shoots: "1200+",
      languages: ["English", "Mandarin"],
      responseTime: "< 3h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1529139513075-1234237b6c8d?auto=format&fit=crop&q=80&w=800", category: "Fashion" }
    ],
    packages: [
      { name: "Essential", duration: "2h", photos: "15 edited photos", price: 500 },
      { name: "Editorial", duration: "4h", photos: "40 edited photos", price: 950 },
      { name: "Portfolio Builder", duration: "6h", photos: "60 photos", price: 1300 }
    ],
    reviews: [
      { rating: 5, quote: "Marcus brings a unique vision to every shoot. A true NYC creative.", author: "Alex K.", date: "Jan 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "5",
    name: "Aiko Tanaka",
    specialties: ["Street", "Portrait"],
    city: "Tokyo",
    pricePerHour: 130,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1503899036084-755c3c0ff9ad?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: false,
    bio: "Exploring the neon-lit streets of Tokyo. Aiko's photography captures the hidden souls of the megalopolis.",
    stats: {
      experience: "6 Years",
      shoots: "500+",
      languages: ["Japanese", "English"],
      responseTime: "< 6h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800", category: "Street" }
    ],
    packages: [
      { name: "Essential", duration: "1.5h", photos: "12 edited photos", price: 195 },
      { name: "Cyberpunk", duration: "3h", photos: "30 edited photos", price: 350 }
    ],
    reviews: [
      { rating: 4.5, quote: "Intense and beautiful work. She knows Tokyo's best hidden spots.", author: "Kenji R.", date: "Feb 2024" }
    ],
    unavailableDates: ["2026-04-25"]
  },
  {
    id: "6",
    name: "Lucas Silva",
    specialties: ["Street", "Landscape"],
    city: "Rio de Janeiro",
    pricePerHour: 110,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "The vibrant life of Rio, from the Cristo to the favelas. Lucas captures the soul of Brazil.",
    stats: {
      experience: "7 Years",
      shoots: "450+",
      languages: ["Portuguese", "English"],
      responseTime: "< 2h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800", category: "Landscape" },
      { url: "https://images.unsplash.com/photo-1490604001847-b712b0c2f967?auto=format&fit=crop&q=80&w=800", category: "Landscape" }
    ],
    packages: [
      { name: "Trail", duration: "3h", photos: "25 edited photos", price: 330 },
      { name: "Expedition", duration: "6h", photos: "60 edited photos", price: 600 }
    ],
    reviews: [
      { rating: 5, quote: "Lucas took us to places we never would have found. Incredible shots.", author: "Beatriz L.", date: "Mar 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "7",
    name: "Isabella Rossi",
    specialties: ["Fashion", "Portrait"],
    city: "Milan",
    pricePerHour: 180,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Taste through the lens. Isabella collaborates with Michelin-star chefs to visualize the art of gastronomy.",
    stats: {
      experience: "9 Years",
      shoots: "800+",
      languages: ["Italian", "English"],
      responseTime: "< 2h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800", category: "Portrait" }
    ],
    packages: [
      { name: "Menu", duration: "4h", photos: "20 edited photos", price: 700 },
      { name: "Campaign", duration: "8h", photos: "50 edited photos", price: 1350 }
    ],
    reviews: [
      { rating: 5, quote: "Her photos make you hungry. Perfection in every frame.", author: "Chef Paolo", date: "Jan 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "8",
    name: "David Smith",
    specialties: ["Street", "Portrait"],
    city: "London",
    pricePerHour: 140,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Capturing the raw energy of London's streets. David's work is gritty, real, and unapologetically urban.",
    stats: {
      experience: "4 Years",
      shoots: "250+",
      languages: ["English"],
      responseTime: "< 4h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1520986606214-8b456906c813?auto=format&fit=crop&q=80&w=800", category: "Portrait" }
    ],
    packages: [
      { name: "Street Walk", duration: "2h", photos: "20 edited photos", price: 280 }
    ],
    reviews: [
      { rating: 4, quote: "Great energy, caught some amazing candid moments.", author: "Sarah J.", date: "Dec 2023" }
    ],
    unavailableDates: []
  },
  {
    id: "9",
    name: "Chloe Durand",
    specialties: ["Event", "Portrait"],
    city: "Paris",
    pricePerHour: 160,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "From galas to underground clubs, Chloe documents the Parisian social scene with elegance and flair.",
    stats: {
      experience: "8 Years",
      shoots: "600+",
      languages: ["French", "English"],
      responseTime: "< 2h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800", category: "Event" },
      { url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800", category: "Event" },
      { url: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800", category: "Event" }
    ],
    packages: [
      { name: "Evening", duration: "4h", photos: "50 edited photos", price: 640 },
      { name: "Nightlife", duration: "6h", photos: "80 edited photos", price: 900 }
    ],
    reviews: [
      { rating: 5, quote: "Chloe is invisible yet everywhere. She caught all the best moments.", author: "Pierre G.", date: "Feb 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "10",
    name: "Sami Rahal",
    specialties: ["Portrait", "Fashion"],
    city: "Paris",
    pricePerHour: 220,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: false,
    bio: "Visualizing the future of cities. Sami document modern landmarks and desert landscapes with a geometric focus.",
    stats: {
      experience: "10 Years",
      shoots: "350+",
      languages: ["Arabic", "English", "French"],
      responseTime: "< 8h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1510673398445-94f476ef2cbc?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1449156001935-cf2d73b39e7b?auto=format&fit=crop&q=80&w=800", category: "Portrait" }
    ],
    packages: [
      { name: "Structure", duration: "3h", photos: "15 edited photos", price: 650 }
    ],
    reviews: [
      { rating: 5, quote: "Precision and vision. Sami's work is architectural poetry.", author: "Hassan A.", date: "Jan 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "11",
    name: "Zara Khan",
    specialties: ["Portrait", "Family"],
    city: "London",
    pricePerHour: 90,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1524492451983-5a029f74e9b1?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Human stories in every frame. Zara documents life with empathy and truth.",
    stats: {
      experience: "5 Years",
      shoots: "400+",
      languages: ["Hindi", "English", "Urdu"],
      responseTime: "< 5h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800", category: "Portrait" }
    ],
    packages: [
       { name: "Day in Life", duration: "6h", photos: "50 edited photos", price: 500 }
    ],
    reviews: [
      { rating: 5, quote: "Zara has a gift for making the invisible visible.", author: "Rohan S.", date: "Mar 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "12",
    name: "Oliver Wood",
    specialties: ["Wedding", "Event"],
    city: "London",
    pricePerHour: 190,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Timeless wedding photography with a modern twist. Oliver documents your day with style and joy.",
    stats: {
      experience: "11 Years",
      shoots: "300+ Weddings",
      languages: ["English"],
      responseTime: "< 2h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800", category: "Wedding" },
      { url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800", category: "Wedding" },
      { url: "https://images.unsplash.com/photo-1465495910483-0d758c057305?auto=format&fit=crop&q=80&w=800", category: "Wedding" }
    ],
    packages: [
      { name: "The Big Day", duration: "10h", photos: "150 edited photos", price: 1800 }
    ],
    reviews: [
      { rating: 5, quote: "Oliver was part of the family by the end of the night. His photos are magic.", author: "Emma B.", date: "Jan 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "13",
    name: "Yuki Sato",
    specialties: ["Portrait", "Family"],
    city: "Osaka",
    pricePerHour: 100,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Classic portraiture with a focus on natural light and human connection.",
    stats: {
      experience: "7 Years",
      shoots: "450+",
      languages: ["Japanese", "English"],
      responseTime: "< 3h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800", category: "Portrait" }
    ],
    packages: [
      { name: "Session", duration: "1h", photos: "8 edited photos", price: 100 }
    ],
    reviews: [
      { rating: 5, quote: "Simple, beautiful, and professional.", author: "Kenji S.", date: "Feb 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "14",
    name: "Elena Petrov",
    specialties: ["Portrait", "Fashion"],
    city: "Moscow",
    pricePerHour: 115,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Classic beauty captured in the heart of Russia. Elena specializes in high-contrast studio portraits.",
    stats: {
      experience: "9 Years",
      shoots: "600+",
      languages: ["Russian", "English"],
      responseTime: "< 2h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800", category: "Portrait" },
      { url: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800", category: "Fashion" }
    ],
    packages: [
      { name: "Classic", duration: "1h", photos: "10 edited photos", price: 115 }
    ],
    reviews: [
      { rating: 5, quote: "Perfect lighting and direction.", author: "Ivan S.", date: "Jan 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "15",
    name: "Marco Rossi",
    specialties: ["Street", "Event"],
    city: "Rome",
    pricePerHour: 125,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1512413316925-fd4b93f31521?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "The eternal city through a modern lens. Marco captures the soul of Italy's capital.",
    stats: {
      experience: "6 Years",
      shoots: "350+",
      languages: ["Italian", "English", "Spanish"],
      responseTime: "< 1h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800", category: "Street" },
      { url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800", category: "Event" }
    ],
    packages: [
      { name: "Passeggiata", duration: "2h", photos: "20 edited photos", price: 250 }
    ],
    reviews: [
      { rating: 5, quote: "He knows every secret street in Rome.", author: "Giulia F.", date: "Feb 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "16",
    name: "Satoshi Tanaka",
    specialties: ["Fashion", "Portrait"],
    city: "Tokyo",
    pricePerHour: 180,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1503852993703-ad3e44b971f5?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: false,
    bio: "Avant-garde visual stories from the neon streets of Tokyo. Satoshi pushes the boundaries of contemporary fashion photography.",
    stats: {
      experience: "12 Years",
      shoots: "1200+",
      languages: ["Japanese", "English"],
      responseTime: "< 4h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800", category: "Fashion" },
      { url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800", category: "Fashion" }
    ],
    packages: [
      { name: "Editorial", duration: "4h", photos: "40 edited photos", price: 700 }
    ],
    reviews: [
      { rating: 5, quote: "His vision is light years ahead.", author: "Yuki M.", date: "Feb 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "17",
    name: "Lucia Soares",
    specialties: ["Family", "Portrait"],
    city: "Lisbon",
    pricePerHour: 95,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Capturing the warmth and light of Portuguese families. Lucia's style is natural, emotive, and timeless.",
    stats: {
      experience: "5 Years",
      shoots: "280+",
      languages: ["Portuguese", "English", "French"],
      responseTime: "< 1h"
    },
    portfolio: [
      { url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800", category: "Family" },
      { url: "https://images.unsplash.com/photo-1536640712257-2a2d8fdc4a9a?auto=format&fit=crop&q=80&w=800", category: "Family" }
    ],
    packages: [
      { name: "Family Story", duration: "1.5h", photos: "15 edited photos", price: 140 }
    ],
    reviews: [
      { rating: 5, quote: "She was wonderful with the kids.", author: "Ana L.", date: "Mar 2024" }
    ],
    unavailableDates: []
  },
  {
    id: "18",
    name: "Liam O'Brien",
    specialties: ["Wedding", "Event"],
    city: "Dublin",
    pricePerHour: 180,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Storytelling at the heart of the celebration.",
    stats: { experience: "8 Years", shoots: "150 Weddings", languages: ["English", "Irish"], responseTime: "< 2h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800", category: "Wedding" }],
    packages: [{ name: "The Celidai", duration: "8h", photos: "100 photos", price: 1400 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "19",
    name: "Nina Petrova",
    specialties: ["Fashion", "Portrait"],
    city: "Moscow",
    pricePerHour: 160,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "High fashion, high energy.",
    stats: { experience: "6 Years", shoots: "400+", languages: ["Russian", "English"], responseTime: "< 3h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800", category: "Fashion" }],
    packages: [{ name: "Shoot", duration: "2h", photos: "20 photos", price: 320 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "20",
    name: "Omar Farooq",
    specialties: ["Event", "Wedding"],
    city: "Dubai",
    pricePerHour: 250,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Luxury hospitality and event photography.",
    stats: { experience: "10 Years", shoots: "1000+", languages: ["Arabic", "English"], responseTime: "< 1h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800", category: "Event" }],
    packages: [{ name: "Elite", duration: "4h", photos: "50 photos", price: 1000 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "21",
    name: "Sakura Ito",
    specialties: ["Portrait", "Family"],
    city: "Kyoto",
    pricePerHour: 110,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Traditional Japanese aesthetics meets modern portraiture.",
    stats: { experience: "5 Years", shoots: "300+", languages: ["Japanese", "English"], responseTime: "< 2h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1510673398445-94f476ef2cbc?auto=format&fit=crop&q=80&w=800", category: "Portrait" }],
    packages: [{ name: "Kimono", duration: "2h", photos: "15 photos", price: 220 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "22",
    name: "Mateo Garcia",
    specialties: ["Street", "Event"],
    city: "Barcelona",
    pricePerHour: 130,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Capturing the Mediterranean street life.",
    stats: { experience: "7 Years", shoots: "600+", languages: ["Spanish", "English", "Catalan"], responseTime: "< 4h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800", category: "Street" }],
    packages: [{ name: "Gothic Quarter", duration: "1.5h", photos: "12 photos", price: 195 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "23",
    name: "Amara Okoro",
    specialties: ["Wedding", "Family"],
    city: "Lagos",
    pricePerHour: 140,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Colorful, vibrant celebrations of life and love.",
    stats: { experience: "9 Years", shoots: "400+", languages: ["English", "Yoruba", "Igbo"], responseTime: "< 2h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=800", category: "Wedding" }],
    packages: [{ name: "Joy", duration: "5h", photos: "60 photos", price: 700 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "24",
    name: "Sven Olsen",
    specialties: ["Street", "Portrait"],
    city: "Stockholm",
    pricePerHour: 150,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Scandinavian minimalism in every shot.",
    stats: { experience: "6 Years", shoots: "200+", languages: ["Swedish", "English"], responseTime: "< 5h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800", category: "Street" }],
    packages: [{ name: "Nordic", duration: "2h", photos: "15 photos", price: 300 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "25",
    name: "Isabella Moretti",
    specialties: ["Fashion", "Event"],
    city: "Rome",
    pricePerHour: 170,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Elegance defined by light.",
    stats: { experience: "11 Years", shoots: "900+", languages: ["Italian", "English", "French"], responseTime: "< 2h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1529139513075-1234237b6c8d?auto=format&fit=crop&q=80&w=800", category: "Fashion" }],
    packages: [{ name: "Roma", duration: "3h", photos: "25 photos", price: 510 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "26",
    name: "Jean-Luc Blanc",
    specialties: ["Wedding", "Portrait"],
    city: "Paris",
    pricePerHour: 210,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Parisian romance, captured forever.",
    stats: { experience: "15 Years", shoots: "500+ Weddings", languages: ["French", "English"], responseTime: "< 1h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800", category: "Wedding" }],
    packages: [{ name: "Eternité", duration: "10h", photos: "120 photos", price: 2100 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "27",
    name: "Sofia Mendez",
    specialties: ["Family", "Portrait"],
    city: "Mexico City",
    pricePerHour: 80,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Capturando el corazón de la familia.",
    stats: { experience: "4 Years", shoots: "150+", languages: ["Spanish", "English"], responseTime: "< 6h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800", category: "Family" }],
    packages: [{ name: "Mini", duration: "1h", photos: "10 photos", price: 80 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "28",
    name: "Hans Mueller",
    specialties: ["Event", "Street"],
    city: "Berlin",
    pricePerHour: 110,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Technical precision meets underground culture.",
    stats: { experience: "5 Years", shoots: "300+", languages: ["German", "English"], responseTime: "< 4h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800", category: "Event" }],
    packages: [{ name: "Focus", duration: "3h", photos: "30 photos", price: 330 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "29",
    name: "Lei Wang",
    specialties: ["Fashion", "Portrait"],
    city: "Shanghai",
    pricePerHour: 190,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1503899036084-755c3c0ff9ad?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "High-end editorial photography with a futuristic edge.",
    stats: { experience: "8 Years", shoots: "500+", languages: ["Mandarin", "English"], responseTime: "< 2h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800", category: "Fashion" }],
    packages: [{ name: "Main", duration: "4h", photos: "40 photos", price: 760 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "30",
    name: "Emma Watson",
    specialties: ["Portrait", "Family"],
    city: "London",
    pricePerHour: 110,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Natural, timeless, and honest portraiture.",
    stats: { experience: "7 Years", shoots: "400+", languages: ["English"], responseTime: "< 3h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800", category: "Portrait" }],
    packages: [{ name: "Session", duration: "1.5h", photos: "12 photos", price: 165 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "31",
    name: "Carlos Rivera",
    specialties: ["Street", "Portrait"],
    city: "New York",
    pricePerHour: 120,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "The soul of the Bronx and beyond.",
    stats: { experience: "6 Years", shoots: "300+", languages: ["English", "Spanish"], responseTime: "< 4h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800", category: "Street" }],
    packages: [{ name: "NYC Soul", duration: "2h", photos: "20 photos", price: 240 }],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "32",
    name: "Fatima Al-Sayed",
    specialties: ["Wedding", "Event"],
    city: "London",
    pricePerHour: 200,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Exquisite details and grand narratives for high-profile events.",
    stats: { experience: "12 Years", shoots: "200+ Events", languages: ["Arabic", "English"], responseTime: "< 1h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800", category: "Wedding" }],
    packages: [
      { name: "Royal", duration: "12h", photos: "250 photos", price: 2400 },
      { name: "Digital Plus", duration: "2h", photos: "25 photos", price: 450 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "33",
    name: "Jin-Ho Kim",
    specialties: ["Fashion", "Street"],
    city: "Seoul",
    pricePerHour: 145,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1503899036084-755c3c0ff9ad?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "K-Fashion specialist capturing the aesthetic of Gangnam.",
    stats: { experience: "7 Years", shoots: "400+", languages: ["Korean", "English"], responseTime: "< 2h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?auto=format&fit=crop&q=80&w=800", category: "Fashion" }],
    packages: [
      { name: "K-Style", duration: "3h", photos: "30 photos", price: 400 },
      { name: "Seoul Street", duration: "1.5h", photos: "15 photos", price: 200 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "34",
    name: "Aarav Sharma",
    specialties: ["Wedding", "Portrait"],
    city: "Mumbai",
    pricePerHour: 100,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Vibrant Indian weddings and soulful portraits.",
    stats: { experience: "10 Years", shoots: "300 Weddings", languages: ["Hindi", "English"], responseTime: "< 1h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800", category: "Wedding" }],
    packages: [
      { name: "Sangeet", duration: "4h", photos: "100 photos", price: 350 },
      { name: "Full Wedding", duration: "12h", photos: "400 photos", price: 1000 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "35",
    name: "Sofia Bianchi",
    specialties: ["Fashion", "Portrait"],
    city: "Cape Town",
    pricePerHour: 90,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Natural light photography at the tip of Africa.",
    stats: { experience: "5 Years", shoots: "250+", languages: ["English", "Afrikaans"], responseTime: "< 2h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800", category: "Portrait" }],
    packages: [
      { name: "Sunset Session", duration: "1.5h", photos: "15 photos", price: 130 },
      { name: "Wild Coast", duration: "3h", photos: "30 photos", price: 250 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "36",
    name: "James Miller",
    specialties: ["Event", "Corporate"],
    city: "Sydney",
    pricePerHour: 180,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Professional corporate and high-end event photography.",
    stats: { experience: "15 Years", shoots: "1200+", languages: ["English"], responseTime: "< 1h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800", category: "Event" }],
    packages: [
      { name: "Corporate Headshots", duration: "2h", photos: "10 photos", price: 400 },
      { name: "Event Coverage", duration: "4h", photos: "100 photos", price: 800 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "37",
    name: "Sunan Wattana",
    specialties: ["Street", "Portrait"],
    city: "Bangkok",
    pricePerHour: 75,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "The vibrant neon life of Bangkok's night markets and street food scenes.",
    stats: { experience: "4 Years", shoots: "200+", languages: ["Thai", "English"], responseTime: "< 3h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?auto=format&fit=crop&q=80&w=800", category: "Street" }],
    packages: [
      { name: "Night Market", duration: "2h", photos: "20 photos", price: 140 },
      { name: "Tuk Tuk Tour", duration: "1h", photos: "10 photos", price: 70 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "38",
    name: "Valentina Rossi",
    specialties: ["Wedding", "Portrait"],
    city: "Buenos Aires",
    pricePerHour: 85,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Capturing the elegance and passion of Tango city.",
    stats: { experience: "8 Years", shoots: "400+", languages: ["Spanish", "English"], responseTime: "< 2h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80&w=800", category: "Portrait" }],
    packages: [
      { name: "Tango Love", duration: "1.5h", photos: "15 photos", price: 120 },
      { name: "La Boca Colors", duration: "2h", photos: "25 photos", price: 160 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "39",
    name: "Youssef Alaoui",
    specialties: ["Street", "Landscape"],
    city: "Marrakech",
    pricePerHour: 95,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "The red city through my lens. Medinas, deserts, and details.",
    stats: { experience: "6 Years", shoots: "300+", languages: ["Arabic", "French", "English"], responseTime: "< 1h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&q=80&w=800", category: "Street" }],
    packages: [
      { name: "Medina Magic", duration: "2h", photos: "25 photos", price: 180 },
      { name: "Desert Golden Hour", duration: "4h", photos: "40 photos", price: 350 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "40",
    name: "Chloe Henderson",
    specialties: ["Fashion", "Portrait"],
    city: "Los Angeles",
    pricePerHour: 220,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Hollywood-ready portraits and fashion editorials.",
    stats: { experience: "12 Years", shoots: "800+", languages: ["English"], responseTime: "< 1h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800", category: "Fashion" }],
    packages: [
      { name: "Studio Pro", duration: "3h", photos: "15 retouched photos", price: 650 },
      { name: "Social Star", duration: "1h", photos: "5 photos", price: 250 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "41",
    name: "Oliver Thompson",
    specialties: ["Landscape", "Portrait"],
    city: "Toronto",
    pricePerHour: 110,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1490604001847-b712b0c2f967?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Capturing the balance between urban Toronto and the Canadian wilderness.",
    stats: { experience: "9 Years", shoots: "500+", languages: ["English", "French"], responseTime: "< 2h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1490604001847-b712b0c2f967?auto=format&fit=crop&q=80&w=800", category: "Landscape" }],
    packages: [
      { name: "Cityscape", duration: "2h", photos: "20 photos", price: 200 },
      { name: "Nature Escape", duration: "4h", photos: "40 photos", price: 380 }
    ],
    reviews: [],
    unavailableDates: []
  },
  {
    id: "42",
    name: "Elif Demir",
    specialties: ["Street", "Wedding"],
    city: "Istanbul",
    pricePerHour: 100,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=1920",
    availableThisWeek: true,
    bio: "Where East meets West. Documenting the timeless beauty of the Bosphorus.",
    stats: { experience: "7 Years", shoots: "350+", languages: ["Turkish", "English"], responseTime: "< 1h" },
    portfolio: [{ url: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=800", category: "Street" }],
    packages: [
      { name: "Bosphorus Dream", duration: "2h", photos: "25 photos", price: 180 },
      { name: "Old City Tale", duration: "3h", photos: "35 photos", price: 250 }
    ],
    reviews: [],
    unavailableDates: []
  }
];
