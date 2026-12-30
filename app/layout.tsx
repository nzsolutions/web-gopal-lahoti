import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Gopal Lahoti • Luxury Interior Architecture & Spatial Design",
  description:
    "Award-winning bespoke interior design, turnkey architecture, and spatial harmony by Gopal Lahoti. Sculpting luxurious residences, sky penthouses, corporate headquarters, and sacred sanctums.",
  keywords: [
    "Gopal Lahoti",
    "Gopal Lahoti Designs",
    "Luxury Interior Design",
    "Turnkey Interior Architecture",
    "Penthouse Interior Design Mumbai",
    "Interior Designer Pune",
    "Italian Marble Living Room",
    "Bespoke Millwork",
  ],
  authors: [{ name: "Gopal Lahoti" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${bodoniModa.variable} ${jost.variable}`}>
      <head>
        <link rel="preload" as="image" href="/assets/textures/italian_black_marble.jpg" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/assets/hallway_murals/mural_01.jpg" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/assets/hallway_murals/mural_02.jpg" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/assets/hallway_murals/mural_03.jpg" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/assets/hallway_murals/mural_04.jpg" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/assets/exhibition/ch1_living.jpg" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#080809] text-[#f4f1ea] font-sans antialiased selection:bg-[#c5a880] selection:text-[#080809]">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
