"use client";

import { useCallback, useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

type FormState = {
  name: string;
  tag: string;
  description: string;
  image: string;
  priceUsd: string;
  stock: string;
};

const EMPTY_FORM: FormState = {
  name: "",
  tag: "",
  description: "",
  image: "",
  priceUsd: "",
  stock: "1",
};

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      const data = (await res.json()) as { products: Product[] };
      setProducts(data.products);
    } catch {
      setError("Could not load products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setInfo(null);

    const priceCents = Math.round(Number.parseFloat(form.priceUsd) * 100);
    const stock = Number.parseInt(form.stock, 10);

    if (Number.isNaN(priceCents) || priceCents <= 0) {
      setError("Price must be a positive number");
      return;
    }
    if (Number.isNaN(stock) || stock < 0) {
      setError("Stock must be a non-negative integer");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          tag: form.tag.trim(),
          description: form.description.trim(),
          image: form.image.trim(),
          price: priceCents,
          currency: "usd",
          stock,
        }),
      });
      const data = (await res.json()) as {
        product?: Product;
        error?: string;
        details?: string[];
      };
      if (!res.ok) {
        throw new Error(
          data.details?.join(", ") || data.error || "Could not create product",
        );
      }
      setForm(EMPTY_FORM);
      setInfo(`Added ${data.product?.name ?? "product"}.`);
      await loadProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create product");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(`Remove product "${id}"?`)) return;
    setError(null);
    setInfo(null);
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setInfo(`Removed ${id}.`);
      await loadProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
        <div>
          <p className="font-mono text-xs tracking-[0.4em] text-cyan-400/80 mb-3">
            {"// CONTROL PANEL"}
          </p>
          <h1 className="text-3xl md:text-5xl font-semibold text-glow-cyan">
            Admin · Inventory
          </h1>
        </div>
        <span className="font-mono text-xs tracking-[0.3em] text-cyan-200/60 uppercase">
          {products.length.toString().padStart(2, "0")} items online
        </span>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
        <section className="rounded-2xl glass neon-border p-6">
          <h2 className="font-mono text-sm tracking-[0.3em] text-cyan-300 uppercase mb-5">
            Add Product
          </h2>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <Field label="Name">
              <input
                className="input-neon"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="NeonBlade Pro"
                required
              />
            </Field>
            <Field label="Tag">
              <input
                className="input-neon"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                placeholder="Compute, Audio, Aerial…"
                required
              />
            </Field>
            <Field label="Description">
              <textarea
                className="input-neon min-h-[96px]"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Short product description"
                required
              />
            </Field>
            <Field label="Image URL">
              <input
                className="input-neon"
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="https://…"
                required
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Price (USD)">
                <input
                  className="input-neon"
                  type="number"
                  step="0.01"
                  min="0.5"
                  value={form.priceUsd}
                  onChange={(e) =>
                    setForm({ ...form, priceUsd: e.target.value })
                  }
                  placeholder="129.99"
                  required
                />
              </Field>
              <Field label="Stock">
                <input
                  className="input-neon"
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  required
                />
              </Field>
            </div>
            {error && (
              <p className="text-xs font-mono text-rose-300 border border-rose-400/40 bg-rose-500/10 rounded px-3 py-2">
                {error}
              </p>
            )}
            {info && !error && (
              <p className="text-xs font-mono text-emerald-300 border border-emerald-400/40 bg-emerald-500/10 rounded px-3 py-2">
                {info}
              </p>
            )}
            <button
              type="submit"
              className="btn-neon btn-neon-green disabled:opacity-50"
              disabled={submitting}
            >
              {submitting ? "Uploading…" : "Add to catalog"}
            </button>
          </form>
        </section>

        <section className="rounded-2xl glass neon-border p-6">
          <h2 className="font-mono text-sm tracking-[0.3em] text-cyan-300 uppercase mb-5">
            Inventory
          </h2>
          {loading ? (
            <p className="text-cyan-100/60 font-mono text-sm">Loading…</p>
          ) : products.length === 0 ? (
            <p className="text-cyan-100/60 font-mono text-sm">
              No products yet — add one on the left.
            </p>
          ) : (
            <ul className="divide-y divide-cyan-400/10">
              {products.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center gap-4 py-3 first:pt-0"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-cyan-50 truncate">
                      {product.name}
                    </p>
                    <p className="font-mono text-[11px] tracking-wider text-cyan-200/50 truncate">
                      {product.id} · {product.tag} · stock {product.stock}
                    </p>
                  </div>
                  <span className="font-mono text-cyan-300 text-sm whitespace-nowrap">
                    {formatPrice(product.price, product.currency)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(product.id)}
                    className="btn-neon btn-danger"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1.5">
      <span className="font-mono text-[11px] tracking-[0.25em] text-cyan-300/80 uppercase">
        {label}
      </span>
      {children}
    </label>
  );
}
