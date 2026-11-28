import type { Bi } from "../../lib/data";

export interface TimelineItem {
  icon: string;
  year: Bi;
  desc: Bi;
}

export const timeline: TimelineItem[] = [
  {
    icon: "🛵",
    year: { id: "1980-an", en: "1980s" },
    desc: {
      id: "Menyebar dari gerobak ke gerobak di seluruh Bandung.",
      en: "Spread from cart to cart across Bandung.",
    },
  },
  {
    icon: "🏙️",
    year: { id: "1990-an", en: "1990s" },
    desc: {
      id: "Mulai dijual di berbagai kota besar di Indonesia.",
      en: "Started being sold in major cities across Indonesia.",
    },
  },
  {
    icon: "✨",
    year: { id: "2000-an", en: "2000s" },
    desc: {
      id: "Menjadi jajanan favorit nasional dengan banyak variasi baru.",
      en: "Became a favorite national snack with many new variations.",
    },
  },
  {
    icon: "🌏",
    year: { id: "Kini", en: "Today" },
    desc: {
      id: "Batagor mendunia lewat restoran dan konten kuliner daring.",
      en: "Batagor goes global through restaurants and online food content.",
    },
  },
];

export const historyNarrative = [
  {
    id: "Ternyata versi goreng ini justru lebih gurih dan renyah dibanding versi rebusnya, sehingga cepat digemari dan mulai dijajakan berkeliling kota dengan gerobak dorong maupun sepeda.",
    en: "It turned out the fried version tasted even richer and crispier than the boiled original, so it quickly became popular and started being sold around the city from push carts and bicycles.",
  },
  {
    id: "Dari sekadar jajanan kaki lima, kini Batagor telah menjadi salah satu camilan khas Indonesia yang paling dikenal, hadir dalam berbagai variasi, dan terus digemari lintas generasi.",
    en: "From a humble street snack, Batagor has grown into one of Indonesia's most recognized specialty snacks, now available in many variations and loved across generations.",
  },
  {
    id: "Di balik kelezatannya, Batagor juga mencerminkan akulturasi kuliner Tionghoa dan Sunda di Bandung. Teknik pembuatan bakso tahu dan siomay khas Tionghoa berpadu harmonis dengan bumbu kacang serta kecap manis yang akrab di lidah masyarakat lokal.",
    en: "Behind its delicious taste, Batagor also reflects the culinary acculturation of Chinese and Sundanese influences in Bandung. Traditional Chinese fish paste and tofu dumpling techniques blend harmoniously with peanut sauce and sweet soy sauce beloved by locals.",
  },
];

export const aboutNarrative = [
  {
    id: "Ciri khas utama Batagor terletak pada kontras teksturnya: kulit pangsit dan tahu yang digoreng garing keemasan di luar, namun tetap kenyal dan lembut di bagian dalam karena isian adonan ikan tenggiri berbumbu bawang putih.",
    en: "Batagor's signature appeal lies in its contrasting textures: golden, crispy fried wonton skin and tofu on the outside, paired with a springy, tender garlic-seasoned mackerel fish paste inside.",
  },
  {
    id: "Hidangan ini umumnya dipotong-potong selagi hangat lalu disiram saus kacang sangrai yang gurih manis, kecap manis, sambal cabai, serta perasan jeruk limau segar yang menyeimbangkan rasa.",
    en: "It is typically cut into bite-sized pieces while warm and generously topped with savory-sweet roasted peanut sauce, sweet soy sauce, chili paste, and a fresh squeeze of kaffir lime.",
  },
];

export const aboutHighlights = [
  {
    label: { id: "Asal Daerah", en: "Origin" },
    value: { id: "Bandung, Jawa Barat", en: "Bandung, West Java" },
  },
  {
    label: { id: "Bahan Utama", en: "Main Ingredients" },
    value: { id: "Ikan Tenggiri, Tahu & Pangsit", en: "Mackerel, Tofu & Wonton" },
  },
  {
    label: { id: "Sajian Khas", en: "Signature Serving" },
    value: { id: "Saus Kacang, Kecap & Limau", en: "Peanut Sauce, Soy & Lime" },
  },
];
