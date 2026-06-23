import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BİTEBİMUV – Bir Tebessüm Bin Mutluluk Mağazası",
  description:
    "Bir Tebessüm Bin Mutluluk Derneği resmi alışveriş sitesi. Her satın almanız ihtiyaç sahiplerine ulaşıyor.",
  keywords: ["bitebimuv", "yardım derneği", "sosyal sorumluluk", "bağış", "destek"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className={`${inter.className} bg-gray-50 min-h-screen flex flex-col`}>
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
