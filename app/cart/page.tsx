"use client";

import { useCart } from "@/lib/cart-context";
import { TrashIcon, MinusIcon, PlusIcon, ShoppingBagIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";

export default function CartPage() {
  const { state, dispatch, totalPrice, totalItems } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center py-20">
          <ShoppingBagIcon className="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Sepetiniz Boş</h2>
          <p className="text-gray-500 mb-8">Henüz hiçbir ürün eklenmemiş.</p>
          <Link
            href="/shop"
            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all"
          >
            Mağazaya Git
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black text-gray-900 mb-8">Alışveriş Sepeti</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {state.items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-800 truncate">{item.name}</h3>
                  <p className="text-xs text-amber-600 mt-0.5">{item.impact}</p>
                  <p className="text-lg font-black text-gray-900 mt-1">
                    ₺{(item.price * item.quantity).toLocaleString("tr-TR")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch({ type: "UPDATE_QUANTITY", id: item.id, quantity: item.quantity - 1 })}
                    className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <MinusIcon className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold text-gray-800">{item.quantity}</span>
                  <button
                    onClick={() => dispatch({ type: "UPDATE_QUANTITY", id: item.id, quantity: item.quantity + 1 })}
                    className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <PlusIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => dispatch({ type: "REMOVE_ITEM", id: item.id })}
                    className="ml-2 w-8 h-8 rounded-full bg-red-50 flex items-center justify-center hover:bg-red-100 transition-colors"
                  >
                    <TrashIcon className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="font-bold text-lg text-gray-800 mb-4">Sipariş Özeti</h2>
              <div className="space-y-3 text-sm text-gray-600 mb-4">
                <div className="flex justify-between">
                  <span>Ürün Sayısı</span>
                  <span className="font-medium text-gray-800">{totalItems} adet</span>
                </div>
                <div className="flex justify-between">
                  <span>Ara Toplam</span>
                  <span className="font-medium text-gray-800">₺{totalPrice.toLocaleString("tr-TR")}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Kargo</span>
                  <span className="font-medium">Ücretsiz</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between text-base font-black text-gray-900">
                  <span>Toplam</span>
                  <span>₺{totalPrice.toLocaleString("tr-TR")}</span>
                </div>
              </div>

              <div className="bg-amber-50 rounded-xl p-3 mb-4 text-xs text-amber-700">
                💛 Ödemenizin tamamı ihtiyaç sahiplerine ulaşır. Derneğimiz tüm maliyetleri ayrıca karşılar.
              </div>

              <Link
                href="/checkout"
                className="w-full flex items-center justify-center bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                Ödemeye Geç →
              </Link>
              <Link
                href="/shop"
                className="w-full flex items-center justify-center mt-3 text-gray-600 hover:text-amber-600 font-medium text-sm py-2 transition-colors"
              >
                ← Alışverişe Devam Et
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
