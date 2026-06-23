import Link from "next/link";
import { HeartIcon } from "@heroicons/react/24/solid";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                <HeartIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-white">BİTEBİMUV</p>
                <p className="text-xs text-amber-400">Bir Tebessüm Bin Mutluluk Derneği</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              Bilinçli insanların sosyal sorumluluk alanlarında çeşitli projeler gerçekleştirerek topluma
              faydalı olmayı hedeflediği gönüllü kuruluşumuz. Her satın alma, bir hayata dokunur.
            </p>
            <div className="flex gap-4 mt-4">
              {["Instagram", "Twitter", "YouTube", "Facebook"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs text-gray-500 hover:text-amber-400 transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-white mb-3">Hızlı Bağlantılar</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/shop", label: "Mağaza" },
                { href: "/about", label: "Hakkımızda" },
                { href: "/contact", label: "İletişim" },
                { href: "#", label: "Gizlilik Politikası" },
                { href: "#", label: "Kullanım Koşulları" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-3">İletişim</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📧 admin@bitebimuv.org</li>
              <li>🌐 bitebimuv.com</li>
              <li>📍 Hatay, Adana, Mersin,<br />Ankara, İstanbul</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2024 BİTEBİMUV – Bir Tebessüm Bin Mutluluk Derneği. Tüm hakları saklıdır.</p>
          <p className="flex items-center gap-1">
            Sevgiyle yapıldı <HeartIcon className="w-4 h-4 text-red-500 inline" />
          </p>
        </div>
      </div>
    </footer>
  );
}
