import type { Metadata } from "next";
import { Inter, Tajawal } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const tajawal = Tajawal({
  weight: ["300", "400", "500", "700"],
  subsets: ["arabic"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "DropStore - متجر دروب شيبنج",
  description:
    "متجرك الأول للدروب شيبنج من AliExpress بجودة عالية وأسعار منافسة",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="ltr">
      <body className={`${tajawal.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
