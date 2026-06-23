import { HeartIcon, MapPinIcon, UserGroupIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const cities = ["Hatay", "Adana", "Mersin", "Ankara", "İstanbul"];

const values = [
  { title: "Şeffaflık", desc: "Tüm kaynak kullanımını bağışçılarımızla paylaşıyoruz." },
  { title: "Gönüllülük", desc: "Ekibimizin tamamı gönüllü bireylerden oluşur." },
  { title: "Sürdürülebilirlik", desc: "Kısa vadeli yardımın ötesinde kalıcı çözümler üretiyoruz." },
  { title: "Kapsayıcılık", desc: "Din, dil, ırk ayrımı gözetmeksizin herkese ulaşıyoruz." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-500 to-orange-500 py-20 text-white text-center px-4">
        <HeartIcon className="w-16 h-16 mx-auto mb-4 opacity-90" />
        <h1 className="text-4xl sm:text-5xl font-black mb-4">Hakkımızda</h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90">
          Bir tebessüm ile başlayan yolculuk, binlerce mutluluğa dönüştü.
        </p>
      </div>

      {/* Mission */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-black text-gray-900 mb-4">Kim Biz?</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              <strong>BİTEBİMUV – Bir Tebessüm Bin Mutluluk Derneği</strong>, bilinçli bireylerin
              sosyal sorumluluk alanlarında çeşitli projeler gerçekleştirerek topluma faydalı olmayı
              hedeflediği gönüllü kuruluştur.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Temel amacımız; ihtiyaç sahibi ailelere gıda yardımı, hasta çocuklara moral ziyaretleri,
              huzurevi sakinlerine destek, çocuk yuvalarındaki yetim çocuklara sıcaklık ve
              rehabilitasyon merkezlerindeki engelli bireylere motivasyon sağlamaktır.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Hatay, Adana, Mersin, Ankara ve İstanbul'da aktif olarak faaliyet gösteriyoruz.
              Her gün yüzlerce hayata dokunmaya devam ediyoruz.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Kuruluş Yılı", value: "2015" },
              { label: "Gönüllü", value: "1.200+" },
              { label: "Desteklenen Aile", value: "5.000+" },
              { label: "Proje", value: "300+" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 text-center border border-amber-100"
              >
                <p className="text-3xl font-black text-amber-600">{s.value}</p>
                <p className="text-sm text-gray-600 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-gray-900 text-center mb-10">Değerlerimiz</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
                <h3 className="font-bold text-amber-700 text-lg mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-4">
            <MapPinIcon className="w-8 h-8 text-amber-500 inline mr-2" />
            Aktif Olduğumuz Şehirler
          </h2>
          <p className="text-gray-500 mb-8">Türkiye genelinde büyüyerek devam ediyoruz</p>
          <div className="flex flex-wrap justify-center gap-4">
            {cities.map((c) => (
              <span
                key={c}
                className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold px-6 py-3 rounded-full shadow-md text-lg"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-amber-500 to-orange-500 py-16 text-center text-white px-4">
        <UserGroupIcon className="w-14 h-14 mx-auto mb-4 opacity-90" />
        <h2 className="text-3xl font-black mb-4">Bize Katılın</h2>
        <p className="text-lg opacity-90 max-w-xl mx-auto mb-8">
          Gönüllü olmak ya da destek vermek için bugün iletişime geçin.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/contact"
            className="bg-white text-amber-600 font-bold px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all"
          >
            İletişime Geç
          </Link>
          <Link
            href="/shop"
            className="bg-white/20 hover:bg-white/30 text-white font-bold px-8 py-3 rounded-full border border-white/30 transition-all"
          >
            Mağazaya Git
          </Link>
        </div>
      </section>
    </div>
  );
}
