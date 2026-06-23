import Link from "next/link";
import Image from "next/image";
import { HeartIcon, SparklesIcon, UserGroupIcon, BuildingLibraryIcon } from "@heroicons/react/24/solid";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const stats = [
  { label: "Desteklenen Aile", value: "5.000+" },
  { label: "Gönüllü", value: "1.200+" },
  { label: "Aktif Şehir", value: "5" },
  { label: "Tamamlanan Proje", value: "300+" },
];

const missions = [
  {
    icon: <HeartIcon className="w-7 h-7 text-amber-500" />,
    title: "Hasta Çocuklar",
    desc: "Hastanede tedavi gören çocuklara moral ziyaretleri ve hediye paketleri.",
  },
  {
    icon: <UserGroupIcon className="w-7 h-7 text-amber-500" />,
    title: "Yetim & Kimsesizler",
    desc: "Çocuk yuvalarında kalan yetim çocukları mutlu etme projeleri.",
  },
  {
    icon: <BuildingLibraryIcon className="w-7 h-7 text-amber-500" />,
    title: "Yaşlı & Engelliler",
    desc: "Huzurevi ve rehabilitasyon merkezlerindeki bireylere destek.",
  },
  {
    icon: <SparklesIcon className="w-7 h-7 text-amber-500" />,
    title: "Eğitim Desteği",
    desc: "İhtiyaç sahibi öğrencilere burs ve kırtasiye yardımı.",
  },
];

export default function HomePage() {
  const featured = products.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-amber-200">
              <HeartIcon className="w-4 h-4" />
              Bir Tebessüm Bin Mutluluk Derneği
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6">
              Her Alışveriş{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
                Bir Hayata
              </span>{" "}
              Dokunur
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Mağazamızdan aldığınız her ürün, ihtiyaç sahibi çocuklara, hastalara, yaşlılara
              ve engelli bireylere ulaşıyor. Siz alışveriş yapın, biz ulaştıralım.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/shop"
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105"
              >
                <HeartIcon className="w-5 h-5" />
                Mağazaya Git
              </Link>
              <Link
                href="/about"
                className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-semibold text-lg px-8 py-4 rounded-full shadow-md border border-gray-200 transition-all"
              >
                Bizi Tanıyın
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-amber-500 to-orange-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center text-white">
                <p className="text-3xl sm:text-4xl font-black">{s.value}</p>
                <p className="text-sm sm:text-base opacity-90 mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Neler Yapıyoruz?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Hatay, Adana, Mersin, Ankara ve İstanbul'da hayata geçirdiğimiz projeler
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {missions.map((m) => (
              <div
                key={m.title}
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-4">
                  {m.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-2">{m.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
                Öne Çıkan Paketler
              </h2>
              <p className="text-gray-500">En çok tercih edilen destek paketlerimiz</p>
            </div>
            <Link
              href="/shop"
              className="hidden sm:flex text-amber-600 hover:text-amber-700 font-semibold text-sm border-b border-amber-400 transition-colors"
            >
              Tümünü Gör →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold px-8 py-3 rounded-full shadow-md"
            >
              Tüm Ürünleri Gör
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <HeartIcon className="w-16 h-16 text-amber-400 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Gönüllü Olmak İster misiniz?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Bitebimuv ailesine katılın, birlikte daha fazla insanı mutlu edelim. Gönüllü
            olmak için bizimle iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold px-8 py-4 rounded-full shadow-xl transition-all hover:scale-105"
            >
              Gönüllü Ol
            </Link>
            <Link
              href="/shop"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-all"
            >
              Destek Ver
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
