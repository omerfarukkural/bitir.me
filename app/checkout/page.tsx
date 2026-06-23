"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { useRouter } from "next/navigation";
import { LockClosedIcon, HeartIcon, CheckCircleIcon } from "@heroicons/react/24/solid";

export default function CheckoutPage() {
  const { state, totalPrice, dispatch } = useCart();
  const router = useRouter();
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "", city: "",
    cardNumber: "", cardExpiry: "", cardCvv: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    dispatch({ type: "CLEAR_CART" });
    setLoading(false);
    setDone(true);
  };

  if (done) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
          <CheckCircleIcon className="w-20 h-20 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-black text-gray-900 mb-3">Teşekkürler! 🧡</h1>
          <p className="text-gray-600 mb-6">
            Siparişiniz başarıyla alındı. Desteğiniz ihtiyaç sahiplerine ulaştırılacak.
            E-posta adresinize bilgilendirme gönderildi.
          </p>
          <div className="bg-amber-50 rounded-2xl p-4 mb-6">
            <HeartIcon className="w-8 h-8 text-amber-500 mx-auto mb-2" />
            <p className="text-amber-700 text-sm font-medium">
              Bir tebessüm bin mutluluk — sizin sayenizde!
            </p>
          </div>
          <button
            onClick={() => router.push("/")}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-3 rounded-xl shadow-md"
          >
            Ana Sayfaya Dön
          </button>
        </div>
      </div>
    );
  }

  if (state.items.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black text-gray-900 mb-8">Ödeme</h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="font-bold text-gray-800 mb-4">Kişisel Bilgiler</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "name", label: "Ad Soyad", placeholder: "Ali Veli", type: "text" },
                  { name: "email", label: "E-posta", placeholder: "ali@example.com", type: "email" },
                  { name: "phone", label: "Telefon", placeholder: "05XX XXX XX XX", type: "tel" },
                ].map((f) => (
                  <div key={f.name} className={f.name === "phone" ? "sm:col-span-2" : ""}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                    <input
                      required
                      type={f.type}
                      name={f.name}
                      value={(form as Record<string, string>)[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="font-bold text-gray-800 mb-4">Teslimat Adresi</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Açık Adres</label>
                  <input
                    required
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Sokak, mahalle, bina no..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Şehir</label>
                  <input
                    required
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="İstanbul"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <LockClosedIcon className="w-4 h-4 text-green-500" />
                Ödeme Bilgileri
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kart Numarası</label>
                  <input
                    required
                    type="text"
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={handleChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Son Kullanma</label>
                  <input
                    required
                    type="text"
                    name="cardExpiry"
                    value={form.cardExpiry}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                  <input
                    required
                    type="text"
                    name="cardCvv"
                    value={form.cardCvv}
                    onChange={handleChange}
                    placeholder="123"
                    maxLength={3}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm font-mono"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
                <LockClosedIcon className="w-3 h-3" />
                Ödeme bilgileriniz SSL ile şifrelenerek güvenle iletilir.
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="font-bold text-lg text-gray-800 mb-4">Sipariş Özeti</h2>
              <div className="space-y-2 mb-4">
                {state.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate max-w-[60%]">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="font-medium text-gray-800">
                      ₺{(item.price * item.quantity).toLocaleString("tr-TR")}
                    </span>
                  </div>
                ))}
                <div className="border-t border-gray-100 pt-3 flex justify-between font-black text-gray-900">
                  <span>Toplam</span>
                  <span>₺{totalPrice.toLocaleString("tr-TR")}</span>
                </div>
              </div>
              <div className="bg-amber-50 rounded-xl p-3 mb-4 text-xs text-amber-700">
                💛 Tüm ödemeniz ihtiyaç sahiplerine iletilir.
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    İşleniyor...
                  </>
                ) : (
                  <>
                    <LockClosedIcon className="w-4 h-4" />
                    Güvenli Öde →
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
