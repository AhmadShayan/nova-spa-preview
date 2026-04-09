import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://nova-spa-preview.vercel.app"),
  title: "Nova Spa · Johar Town",
  description: "Nova Spa in Johar Town, Lahore — rated 5★ by 10 clients.",
  openGraph: {
    title: "Nova Spa · Johar Town",
    description: "Johar Town, Lahore's top-rated wellness centre. 10 clients strong.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}