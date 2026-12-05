import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Starfield } from "@/components/Starfield";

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

export const metadata: Metadata = {
  title: "Denzel Escoto · Product designer",
  description: "[Placeholder] Portfolio of Denzel Escoto, product designer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable} h-full`}>
      <body className="min-h-full" suppressHydrationWarning>
        <SmoothScroll />
        <Starfield />
        {children}
        <div aria-hidden="true" className="grain" />
      </body>
    </html>
  );
}
