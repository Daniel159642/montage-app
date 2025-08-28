import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Montage App - Create Beautiful Photo Montages",
  description: "Transform your photos into stunning montages with the perfect soundtrack. Upload photos, choose music, and create cinematic memories in minutes.",
  keywords: "photo montage, video creation, photo slideshow, music video, memories",
  authors: [{ name: "Montage App Team" }],
  creator: "Montage App",
  openGraph: {
    title: "Montage App - Create Beautiful Photo Montages",
    description: "Transform your photos into stunning montages with the perfect soundtrack.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Montage App - Create Beautiful Photo Montages",
    description: "Transform your photos into stunning montages with the perfect soundtrack.",
  },
  robots: "index, follow",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
