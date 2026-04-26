import Link from "next/link";

export default function CancelPage() {
  return (
    <div className="container-bg py-24">
      <div className="surface-card max-w-2xl mx-auto p-12 text-center">
        <h1 className="section-title">Order cancelled</h1>
        <span className="accent-underline accent-underline-center" />
        <p className="mt-6 text-white/80 leading-relaxed">
          No charge was made. You can resume shopping any time.
        </p>
        <Link href="/" className="btn-bg mt-10 inline-flex">
          ← Back to catalog
        </Link>
      </div>
    </div>
  );
}
