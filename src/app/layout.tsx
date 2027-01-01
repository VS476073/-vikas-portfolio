import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import PortfolioChatbot from "../components/PortfolioChatbot";
import { profile } from "../data/portfolio";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });

// On Vercel this resolves to the real domain, so the share image gets an absolute URL.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} - ${profile.role}`,
  description: profile.seoDescription,
  openGraph: {
    title: `${profile.name} - ${profile.role}`,
    description: profile.seoDescription,
    type: "website",
    images: [{ url: profile.avatar, width: 480, height: 480, alt: profile.name }],
  },
};

export const viewport: Viewport = {
  themeColor: "#22104a",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sora.variable} antialiased`}>
        {children}
        <PortfolioChatbot />
      </body>
    </html>
  );
}
