import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import MobileBottomNav from "@/components/MobileBottomNav";
import WhatsAppButton from "@/components/WhatsAppButton";
import FloatingChatbot from "@/components/FloatingChatbot";
import ToastNotification from "@/components/ToastNotification";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Pizza Zone Navsari | Hot. Fresh. Loaded With Flavor.",
  description:
    "Experience the finest hand-stretched wood-fired pizzas in Navsari, India. Loaded with fresh mozzarella cheese, premium ingredients, and warm Italian flavors. Order online now!",
  keywords: [
    "pizza zone navsari",
    "best pizza in navsari",
    "navsari pizza restaurant",
    "italian pizza navsari",
    "jain pizza navsari",
    "order pizza navsari",
  ],
  authors: [{ name: "Pizza Zone Culinary Group" }],
  openGraph: {
    title: "Pizza Zone Navsari | Premium Wood-Fired Pizzas",
    description:
      "Hot, fresh, and loaded with gourmet cheese. Browse our premium menu, active BOGO coupon offers, and track your pizza in real time!",
    url: "https://pizzazone.in",
    siteName: "Pizza Zone",
    images: [
      {
        url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Pizza Zone Premium Pizzas",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-navy text-brand-cream overflow-x-hidden selection:bg-brand-red selection:text-white pb-[68px] lg:pb-0">
        <CartProvider>
          {/* Top scrolling indicator */}
          <ScrollProgress />

          {/* Toast notices panel */}
          <ToastNotification />

          {/* Sticky responsive Navbar */}
          <Navbar />

          {/* Main content viewport */}
          <main className="flex-1 flex flex-col">{children}</main>

          {/* Standard brand footer */}
          <Footer />

          {/* Mobile Bottom Navigation */}
          <MobileBottomNav />

          {/* Floating WhatsApp CTA */}
          <WhatsAppButton />

          {/* Floating interactive Chatbot helper */}
          <FloatingChatbot />
        </CartProvider>
      </body>
    </html>
  );
}
