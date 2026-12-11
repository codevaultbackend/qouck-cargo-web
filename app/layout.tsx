import type { Metadata } from "next";
import { Urbanist, Outfit } from "next/font/google";

import "./globals.css";

// Primary website font
const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-quick-cargo",
  display: "swap",
  preload: true,
  weight: "variable",
});

// Secondary website font
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit-loaded",
  display: "swap",
  preload: true,
  weight: "variable",
});

export const metadata: Metadata = {
  title: {
    default: "Quick Cargo | Ship Smarter. Deliver Faster.",
    template: "%s | Quick Cargo",
  },
  description:
    "Book trucks, rent vehicles, share cargo space and manage your fleet with Quick Cargo.",
  applicationName: "Quick Cargo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${outfit.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}