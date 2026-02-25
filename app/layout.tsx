import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Sehlvet - Luxury Women's Boutique",
  description: "Discover the essence of Indian luxury in Surat. Handcrafted textiles that blend traditional artistry with modern silhouettes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${cormorant.variable} antialiased selection:bg-rose-200 selection:text-rose-900 font-sans`}
        style={{
          fontFamily: 'var(--font-inter), sans-serif',
          backgroundColor: '#faf7f7',
          color: '#2a2a2a',
          cursor: 'none'
        }}
      >
        {children}
      </body>
    </html>
  );
}
