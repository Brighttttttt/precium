import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vazirmatn",
});

export const metadata: Metadata = {
  title: "Precium | محاسبه قیمت قاب",
  description: "محاسبه‌گر سریع قیمت تمام‌شده و فروش قاب",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
    <body className="font-sans antialiased bg-cream text-espresso selection:bg-espresso selection:text-cream">
    {children}
    </body>
    </html>
  );
}