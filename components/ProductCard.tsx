"use client";

import { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { ShoppingCartIcon, HeartIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
  const { dispatch } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    dispatch({ type: "ADD_ITEM", product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
      <div className="relative h-52 overflow-hidden bg-gray-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            %{discount} İndirim
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-amber-600 font-medium uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="font-bold text-gray-800 mb-1.5 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3 flex-1">{product.description}</p>

        <div className="flex items-center gap-1.5 bg-amber-50 rounded-lg px-3 py-2 mb-3">
          <HeartIcon className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
          <p className="text-xs text-amber-700 font-medium">{product.impact}</p>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-xl font-bold text-gray-900">₺{product.price.toLocaleString("tr-TR")}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">
                ₺{product.originalPrice.toLocaleString("tr-TR")}
              </span>
            )}
          </div>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              added
                ? "bg-green-500 text-white scale-95"
                : "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white hover:scale-105 shadow-md"
            }`}
          >
            {added ? (
              <>
                <SparklesIcon className="w-4 h-4" />
                Eklendi!
              </>
            ) : (
              <>
                <ShoppingCartIcon className="w-4 h-4" />
                Sepete Ekle
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
