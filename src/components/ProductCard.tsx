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
    <article className="product-card">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover"
          unoptimized
        />
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="badge">{product.tag}</span>
          <span className="badge badge-stock">
            {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
          </span>
        </div>
        <h3 className="text-base font-semibold text-white leading-snug">
          {product.name}
        </h3>
        <p className="text-sm text-white/70 leading-relaxed line-clamp-3 min-h-[3.6em]">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="text-lg font-semibold text-white">
            {formatPrice(product.price, product.currency)}
          </span>
          <button
            type="button"
            onClick={handleBuy}
            disabled={loading || product.stock === 0}
            className="btn-bg text-sm py-2 px-4"
          >
            {loading
              ? "Connecting…"
              : product.stock === 0
                ? "Unavailable"
                : "Buy"}
          </button>
        </div>
        {error && (
          <p className="text-xs text-rose-300 border border-rose-400/40 bg-rose-500/10 rounded px-2 py-1 mt-1">
            {error}
          </p>
        )}
      </div>
    </article>
  );
}
