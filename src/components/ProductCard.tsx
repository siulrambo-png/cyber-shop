"use client";

import Image from "next/image";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleBuy = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [{ id: product.id, quantity: 1 }] }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Could not start checkout");
      }
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setLoading(false);
    }
  };

  return (
    <article className="group relative overflow-hidden rounded-2xl glass neon-border transition-transform duration-300 hover:-translate-y-1 hover:animate-pulse-glow scanline">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#04060a] via-[#04060a]/60 to-transparent" />
        <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-[0.25em] font-mono uppercase text-cyan-200 bg-black/60 border border-cyan-400/40 rounded">
          {product.tag}
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] tracking-[0.2em] font-mono uppercase text-emerald-300 bg-black/60 border border-emerald-400/40 rounded">
          {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
        </span>
      </div>
      <div className="relative p-5 flex flex-col gap-3">
        <header className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-cyan-50 leading-tight">
            {product.name}
          </h3>
          <span className="font-mono text-cyan-300 neon-text text-sm whitespace-nowrap">
            {formatPrice(product.price, product.currency)}
          </span>
        </header>
        <p className="text-sm text-cyan-100/70 leading-relaxed line-clamp-3 min-h-[3.6em]">
          {product.description}
        </p>
        {error && (
          <p className="text-xs font-mono text-rose-300/90 border border-rose-400/40 bg-rose-500/10 rounded px-2 py-1">
            {error}
          </p>
        )}
        <button
          type="button"
          onClick={handleBuy}
          disabled={loading || product.stock === 0}
          className="btn-neon btn-neon-green disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading
            ? "Connecting…"
            : product.stock === 0
              ? "Unavailable"
              : "Buy with Stripe"}
        </button>
      </div>
    </article>
  );
}
