import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Hanging Rack — Curated Garments, Considered Design",
  description:
    "Explore our hanging rack collection. Rotate, inspect, and discover garments from every angle in an immersive 3D experience.",
  openGraph: {
    title: "Hanging Rack — Curated Garments",
    description:
      "Explore our hanging rack collection. Rotate, inspect, and discover garments from every angle.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf5eb",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-body min-h-screen">
        {children}
      </body>
    </html>
  );
}