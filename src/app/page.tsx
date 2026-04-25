import { ProductCard } from "@/components/ProductCard";
import { productRepository } from "@/lib/products";
import { isStripeConfigured } from "@/lib/stripe";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await productRepository.list();
  const stripeReady = isStripeConfigured();

  return (
    <div className="mx-auto max-w-7xl px-6 pt-16 pb-24">
      <section className="relative mb-16">
        <div className="absolute -inset-x-12 -top-24 h-72 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />
        <p className="font-mono text-xs tracking-[0.4em] text-cyan-400/80 mb-4">
          {"// INCOMING TRANSMISSION"}
        </p>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl text-glow-cyan">
          Tomorrow&apos;s hardware,{" "}
          <span className="text-cyan-300 neon-text">delivered today.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-cyan-100/70 leading-relaxed">
          A hand-curated marketplace of cyber-grade gear. Powered by Next.js 15,
          styled with a Glassmorphism + neon protocol, and wired to Stripe
          Checkout in test mode for safe end-to-end commerce.
        </p>
        {!stripeReady && (
          <div className="mt-6 inline-flex items-center gap-3 rounded-lg border border-amber-400/40 bg-amber-400/5 px-4 py-2 text-xs font-mono text-amber-200">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            Stripe keys not detected — set STRIPE_SECRET_KEY to enable
            checkout.
          </div>
        )}
      </section>

      <section>
        <header className="mb-6 flex items-baseline justify-between">
          <h2 className="font-mono text-sm tracking-[0.4em] text-cyan-300/90 uppercase">
            Catalog · {products.length.toString().padStart(2, "0")} items
          </h2>
          <span className="font-mono text-[11px] tracking-[0.3em] text-cyan-200/40 uppercase hidden sm:block">
            Stripe Test Mode
          </span>
        </header>
        {products.length === 0 ? (
          <p className="rounded-xl glass neon-border px-6 py-10 text-center text-cyan-100/70">
            No products yet. Open{" "}
            <a className="underline text-cyan-300" href="/admin">
              /admin
            </a>{" "}
            to add your first item.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
