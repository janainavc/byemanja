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

export interface Photographer {
  id: string;
  name: string;
  specialty: string;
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
  portfolio: string[];
  packages: Package[];
  reviews: Review[];
  unavailableDates: string[]; // ISO strings
}

export const PHOTOGRAPHERS: Photographer[] = [
  {
    id: "1",
    name: "Elena Vance",
    specialty: "Portrait",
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
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800"
    ],
    packages: [
      { name: "Essential", duration: "1h", photos: "10 edited photos", price: 150 },
      { name: "Story", duration: "3h", photos: "30 edited photos", price: 380 },
      { name: "Full Day", duration: "8h", photos: "80 edited photos", price: 900 }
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
    specialty: "Street",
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
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=800"
    ],
    packages: [
      { name: "Essential", duration: "1h", photos: "15 edited photos", price: 120 },
      { name: "Story", duration: "3h", photos: "40 edited photos", price: 300 },
      { name: "Full Day", duration: "8h", photos: "100 edited photos", price: 750 }
    ],
    reviews: [
      { rating: 5, quote: "Julian's eye for detail is incredible. He caught the soul of Berlin in our shoot.", author: "Hans M.", date: "Mar 2024" }
    ],
    unavailableDates: ["2026-03-23", "2026-03-24", "2026-03-25"]
  },
  {
    id: "3",
    name: "Sofia Mar",
    specialty: "Wedding",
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
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=800"
    ],
    packages: [
      { name: "Essential", duration: "2h", photos: "20 edited photos", price: 400 },
      { name: "Story", duration: "5h", photos: "60 edited photos", price: 900 },
      { name: "Full Day", duration: "12h", photos: "200 edited photos", price: 2200 }
    ],
    reviews: [
      { rating: 5, quote: "The most beautiful photos I've ever seen. Sofia is a true professional.", author: "Maria P.", date: "Dec 2023" }
    ],
    unavailableDates: ["2026-03-27", "2026-03-28"]
  }
];
