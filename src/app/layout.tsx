import { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TabNav from "../components/TabNav";
import ThemeProvider from "../components/ThemeProvider";
import { TabProvider } from "../components/TabContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Vikas Saini - Portfolio",
  description: "Full-Stack Developer & Creative Problem Solver",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <TabProvider>
            <div className="relative min-h-screen flex flex-col text-foreground w-full">
              <TabNav />
              <main className="flex-1 flex flex-col items-stretch justify-center w-full">
                {children}
              </main>
            </div>
          </TabProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
