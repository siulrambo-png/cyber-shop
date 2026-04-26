import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "CyberShop — International Marketplace",
  description:
    "CyberShop — Curated technology marketplace. International product sourcing, secure Stripe checkout, and end-to-end delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <header className="sticky top-0 z-30 bg-black/95 backdrop-blur-sm border-b border-white/10">
          <div className="container-bg flex items-center justify-between py-5">
            <Link href="/" className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex h-8 w-8 items-center justify-center"
              >
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                >
                  <path
                    d="M3 18 L13 8 L19 14 L29 4 L26 14 L18 22 L11 17 L3 24 Z"
                    fill="#3955f4"
                  />
                  <circle cx="24" cy="9" r="2" fill="#3955f4" />
                </svg>
              </span>
              <span className="font-medium tracking-[0.18em] text-base text-white">
                CYBERSHOP LTD
              </span>
            </Link>
            <nav className="flex items-center gap-4 md:gap-8 flex-wrap justify-end">
              <Link href="/" className="nav-link hidden sm:inline-block">
                Home
              </Link>
              <Link
                href="/#about"
                className="nav-link hidden md:inline-block"
              >
                About
              </Link>
              <Link href="/#catalog" className="nav-link">
                Catalog
              </Link>
              <Link
                href="/#values"
                className="nav-link hidden lg:inline-block"
              >
                Our Values
              </Link>
              <Link
                href="/#contact"
                className="nav-link hidden md:inline-block"
              >
                Contact
              </Link>
              <Link href="/admin" className="nav-link">
                Admin
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10 mt-24 bg-black">
          <div className="container-bg py-12">
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-white">
                  Catalog
                </Link>
              </li>
              <li>
                <Link href="/#values" className="hover:text-white">
                  Our Values
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white">
                  Admin
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-center text-xs text-white/50">
              Copyright © {new Date().getFullYear()} All rights reserved —
              CYBERSHOP LTD · Stripe Test Mode
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
