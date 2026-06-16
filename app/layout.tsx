import type { Metadata } from "next";
import { Manrope, Fraunces } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import MouseGradient from "@/components/MouseGradient";

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "Bhishika Doolub — UGC Creator & Brand Storyteller",
  description:
    "I create authentic, high-converting content that helps brands connect with their audience. 50M+ views, 100+ collaborations.",
  openGraph: {
    title: "Bhishika Doolub — UGC Creator & Brand Storyteller",
    description:
      "Authentic, high-converting UGC content for ambitious beauty & lifestyle brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="antialiased">
        <MouseGradient />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
