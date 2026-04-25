import Link from "next/link";

export default function CancelPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <div className="rounded-2xl glass neon-border p-12">
        <p className="font-mono text-xs tracking-[0.4em] text-cyan-300/80 mb-4">
          {"// CHECKOUT ABORTED"}
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold text-glow-cyan">
          Order cancelled.
        </h1>
        <p className="mt-4 text-cyan-100/70">
          No charge was made. You can resume shopping any time.
        </p>
        <Link href="/" className="btn-neon mt-8 inline-flex">
          ← Back to catalog
        </Link>
      </div>
    </div>
  );
}
