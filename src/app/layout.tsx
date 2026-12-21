import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import LockGate from "@/components/LockGate";
import { LangProvider } from "@/lib/i18n";
import AppSetup from "@/components/AppSetup";

// Fonts are downloaded once at build time and served from this app itself.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sukhman",
  description: "My life, kept with me.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  appleWebApp: { capable: true, title: "Sukhman", statusBarStyle: "default" },
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  themeColor: "#f6f4f0",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased">
        <LangProvider>
          <LockGate>{children}</LockGate>
        </LangProvider>
        <AppSetup />
      </body>
    </html>
  );
}
