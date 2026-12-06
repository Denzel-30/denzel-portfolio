import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Starfield } from "@/components/Starfield";
import { AnimPause } from "@/components/AnimPause";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["300", "400"],
});

const description =
  "Product designer, 6 years. B2B products and fintech startups. Based in Metro Manila, working remotely across time zones.";

export const metadata: Metadata = {
  metadataBase: new URL("https://denzelescoto.site"),
  title: "Denzel Escoto · Product designer",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Denzel Escoto",
    title: "Denzel Escoto · Product designer",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Every project is different. My process adapts. Denzel Escoto, product designer." }],
  },
  twitter: { card: "summary_large_image", title: "Denzel Escoto · Product designer", description, images: ["/og.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable} h-full`}>
      <body className="min-h-full" suppressHydrationWarning>
        <SmoothScroll />
        <Starfield />
        <AnimPause />
        {children}
        <div aria-hidden="true" className="grain" />
      </body>
    </html>
  );
}
