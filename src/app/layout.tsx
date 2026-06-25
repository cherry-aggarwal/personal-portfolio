import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cherry Aggarwal — AI Engineer, Distributed Systems Builder, Athlete",
  description:
    "Personal portfolio of Cherry Aggarwal — IIT Jodhpur student building scalable systems, AI-powered applications, and decentralized technologies.",
  keywords: [
    "Cherry Aggarwal",
    "IIT Jodhpur",
    "AI Engineer",
    "Distributed Systems",
    "Portfolio",
    "Full Stack Developer",
    "Machine Learning",
    "Athlete",
  ],
  authors: [{ name: "Cherry Aggarwal" }],
  openGraph: {
    title: "Cherry Aggarwal — AI Engineer & Distributed Systems Builder",
    description:
      "Building scalable systems, AI-powered applications, and decentralized technologies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cherry Aggarwal — AI Engineer & Builder",
    description:
      "Building scalable systems, AI-powered applications, and decentralized technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${jetbrains.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
