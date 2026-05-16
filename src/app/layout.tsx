import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-store";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Glow by Devindi | Hand-poured Scented Candles",
    template: "%s | Glow by Devindi"
  },
  description: "Hand-poured scented candles made to bring warmth, calm, and a little glow into everyday moments. Boutique homemade candles from Sri Lanka.",
  keywords: ["scented candles", "hand-poured candles", "Sri Lanka", "homemade candles", "custom candles", "candle gifts"],
  openGraph: {
    title: "Glow by Devindi",
    description: "Hand-poured scented candles made to bring warmth, calm, and a little glow into everyday moments.",
    url: "https://glowbydevindi.com",
    siteName: "Glow by Devindi",
    locale: "en_LK",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans">
        <CartProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <Toaster position="top-center" />
        </CartProvider>
      </body>
    </html>
  );
}


