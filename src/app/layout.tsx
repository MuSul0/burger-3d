import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Burger3D | Premium Handcrafted Burgers",
  description: "Experience the ultimate burger journey with our 3D interactive menu. Fresh ingredients, bold flavors, unforgettable taste.",
  keywords: ["burger", "restaurant", "3D", "food", "delivery"],
  authors: [{ name: "Burger3D" }],
  openGraph: {
    title: "Burger3D | Premium Handcrafted Burgers",
    description: "Experience the ultimate burger journey with our 3D interactive menu.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
