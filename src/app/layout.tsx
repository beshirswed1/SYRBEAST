import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "SYRBEAST — شاهد أفلام ومسلسلات بجودة عالية",
  description: "شاهد أحدث الأفلام والمسلسلات مجاناً بجودة عالية. أكبر مكتبة محتوى عربي وعالمي.",
  keywords: ["أفلام", "مسلسلات", "مشاهدة", "ستريم", "عربي", "SYRBEAST"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${cairo.className}`} suppressHydrationWarning>
      <body className="antialiased flex flex-col min-h-screen" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
