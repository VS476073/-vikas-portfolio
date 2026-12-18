import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import ThemeProvider from "../components/ThemeProvider";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });

const description =
  "Vikas Saini is a Web Developer at Spraxa Solutions in Ghaziabad, India, working with C#, .NET, React, Node.js and Azure.";

// On Vercel this resolves to the real domain, so the share image gets an absolute URL.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Vikas Saini - Web Developer",
  description,
  openGraph: {
    title: "Vikas Saini - Web Developer",
    description,
    type: "website",
    images: [{ url: "/vikas-avatar.webp", width: 480, height: 480, alt: "Vikas Saini" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1412" },
  ],
};

// Runs before first paint so the saved theme is applied without a white flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${sora.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
