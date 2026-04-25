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
  title: "CyberShop // Neon Marketplace",
  description:
    "A futuristic cyber-tech e-commerce platform built with Next.js 15 and Stripe.",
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
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-20 glass-strong border-b border-cyan-400/20">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-lg neon-border bg-black/60">
                <span className="text-cyan-300 font-mono text-lg neon-text">
                  ◢
                </span>
              </span>
              <span className="font-mono tracking-[0.3em] text-sm text-cyan-300 neon-text">
                CYBER//SHOP
              </span>
            </Link>
            <nav className="flex items-center gap-2">
              <Link href="/" className="btn-neon btn-ghost">
                Catalog
              </Link>
              <Link href="/admin" className="btn-neon">
                Admin
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-cyan-400/10 mt-16">
          <div className="mx-auto max-w-7xl px-6 py-8 text-xs font-mono text-cyan-200/50 flex flex-wrap items-center justify-between gap-4">
            <span>{"// CyberShop v1.0 — built with Next.js 15"}</span>
            <span>STRIPE TEST MODE • NEON PROTOCOL ACTIVE</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
