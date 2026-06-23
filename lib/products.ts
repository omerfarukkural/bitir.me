export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  badge?: string;
  inStock: boolean;
  impact: string;
}

export const categories = [
  { id: "all", name: "Tümü" },
  { id: "gida", name: "Gıda & İaşe" },
  { id: "egitim", name: "Eğitim" },
  { id: "saglik", name: "Sağlık" },
  { id: "giyim", name: "Giyim" },
  { id: "hediye", name: "Hediye Paketleri" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Ramazan Kumanya Paketi",
    description: "Bir aileye aylık temel gıda desteği. Pirinç, bulgur, makarna, yağ, şeker ve daha fazlası.",
    price: 750,
    originalPrice: 950,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500",
    category: "gida",
    badge: "En Çok Tercih",
    inStock: true,
    impact: "1 aileye 1 aylık gıda desteği",
  },
  {
    id: "2",
    name: "Hasta Çocuk Hediye Paketi",
    description: "Hastanede tedavi gören çocuklar için özel oyuncak ve kitap paketi. Bir tebessüm bin mutluluk.",
    price: 350,
    image: "https://images.unsplash.com/photo-1558959615-2b9b9ab2a1a1?w=500",
    category: "hediye",
    badge: "Özel",
    inStock: true,
    impact: "1 hasta çocuğa umut götürür",
  },
  {
    id: "3",
    name: "Okul Çantası & Kırtasiye Seti",
    description: "İhtiyaç sahibi öğrenciler için tam donanımlı okul çantası seti. Kalem, defter, cetvel ve daha fazlası.",
    price: 450,
    originalPrice: 580,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500",
    category: "egitim",
    inStock: true,
    impact: "1 öğrencinin eğitim yılını destekler",
  },
  {
    id: "4",
    name: "Kış Kıyafet Paketi (Çocuk)",
    description: "Kış mevsimi için mont, kazak, bot ve iç çamaşırı seti. 4-12 yaş arası çocuklar için.",
    price: 550,
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500",
    category: "giyim",
    inStock: true,
    impact: "1 çocuğu soğuktan korur",
  },
  {
    id: "5",
    name: "İlaç & Medikal Destek Paketi",
    description: "Kronik hastalık sahibi bireyler için temel ilaç ve medikal malzeme desteği.",
    price: 600,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500",
    category: "saglik",
    badge: "Acil",
    inStock: true,
    impact: "1 hastanın 1 aylık ilaç ihtiyacı",
  },
  {
    id: "6",
    name: "Yaşlı Bakım Paketi",
    description: "Huzurevi ve evde kalan yaşlılar için hijyen malzemeleri, temel gıda ve moral desteği.",
    price: 400,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500",
    category: "saglik",
    inStock: true,
    impact: "1 yaşlıya aylık bakım desteği",
  },
  {
    id: "7",
    name: "Yetim Çocuk Bayram Paketi",
    description: "Bayram öncesi yetim çocuklar için kıyafet, oyuncak ve şeker paketi.",
    price: 500,
    image: "https://images.unsplash.com/photo-1533294455009-a77b7557d2d1?w=500",
    category: "hediye",
    badge: "Özel Gün",
    inStock: true,
    impact: "1 yetim çocuğu güldürür",
  },
  {
    id: "8",
    name: "Engelli Birey Destek Paketi",
    description: "Rehabilitasyon merkezindeki engelli bireyler için moral, materyal ve hijyen desteği.",
    price: 480,
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=500",
    category: "saglik",
    inStock: true,
    impact: "1 engelli bireye aylık destek",
  },
  {
    id: "9",
    name: "Eğitim Bursur Katkısı (Aylık)",
    description: "İhtiyaç sahibi üniversite öğrencisine aylık burs katkısı. Geleceğe yatırım.",
    price: 1000,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500",
    category: "egitim",
    badge: "Popüler",
    inStock: true,
    impact: "1 öğrencinin eğitimini sürdürmesini sağlar",
  },
  {
    id: "10",
    name: "Acil Yardım Gıda Sepeti",
    description: "Afet ve acil durumlar için hazır gıda sepeti. 72 saatlik temel beslenme ihtiyacını karşılar.",
    price: 300,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500",
    category: "gida",
    badge: "Acil",
    inStock: true,
    impact: "1 aileye acil gıda desteği",
  },
  {
    id: "11",
    name: "Bebek & Anne Paketi",
    description: "Yeni anne ve bebek için temel ihtiyaç paketi. Bez, mama, kıyafet ve hijyen malzemeleri.",
    price: 650,
    image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=500",
    category: "gida",
    inStock: true,
    impact: "1 anneye 1 aylık bebek desteği",
  },
  {
    id: "12",
    name: "Doğum Günü Sürprizi",
    description: "Hasta ya da yetim çocuklar için özel doğum günü kutlama paketi. Pasta, balon ve hediye.",
    price: 250,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500",
    category: "hediye",
    inStock: true,
    impact: "1 çocuğun doğum gününü unutulmaz kılar",
  },
];
