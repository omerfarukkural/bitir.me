"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { ShoppingCartIcon, Bars3Icon, XMarkIcon, HeartIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/shop", label: "Mağaza" },
    { href: "/about", label: "Hakkımızda" },
    { href: "/contact", label: "İletişim" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <HeartIcon className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-gray-800 leading-tight text-sm">BİTEBİMUV</p>
              <p className="text-xs text-amber-600 leading-tight">Bir Tebessüm Bin Mutluluk</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-gray-600 hover:text-amber-600 font-medium text-sm transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              className="relative p-2 text-gray-600 hover:text-amber-600 transition-colors"
            >
              <ShoppingCartIcon className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link
              href="/shop"
              className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all shadow-md hover:shadow-lg"
            >
              <HeartIcon className="w-4 h-4" />
              Destek Ol
            </Link>

            {/* Mobile menu */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 text-gray-600"
            >
              {open ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden bg-white border-t border-amber-100 px-4 py-3 space-y-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-gray-700 font-medium hover:text-amber-600 transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/shop"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 mt-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-2.5 rounded-full"
          >
            <HeartIcon className="w-4 h-4" />
            Destek Ol
          </Link>
        </div>
      )}
    </header>
  );
}
