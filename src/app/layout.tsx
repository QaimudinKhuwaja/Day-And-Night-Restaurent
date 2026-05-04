import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: "Day and Night - Delicious Fast Food in Gambat",
  description:
    "Welcome to Day and Night, Gambat's premier fast food destination. Enjoy delicious burgers, pizza, fries, and more at Bhittai Chowk, Gambat.",
  keywords: [
    "fast food",
    "restaurant",
    "Gambat",
    "burgers",
    "pizza",
    "food delivery",
    "Day and Night",
  ],
  authors: [{ name: "Day and Night Restaurant" }],
  openGraph: {
    title: "Day and Night - Delicious Fast Food in Gambat",
    description:
      "Welcome to Day and Night, Gambat's premier fast food destination.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className="font-sans antialiased text-gray-800 bg-white">
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
