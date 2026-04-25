import Link from "next/link";

type SuccessSearchParams = Promise<{ session_id?: string }>;

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: SuccessSearchParams;
}) {
  const { session_id } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <div className="rounded-2xl glass neon-border-green p-12">
        <p className="font-mono text-xs tracking-[0.4em] text-emerald-300/90 mb-4">
          {"// TRANSACTION COMPLETE"}
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold neon-text-green text-emerald-200">
          Payment received.
        </h1>
        <p className="mt-4 text-cyan-100/70">
          Your test-mode order has been logged. In a real deployment, a webhook
          would now trigger fulfilment.
        </p>
        {session_id && (
          <p className="mt-6 font-mono text-xs text-cyan-300/70 break-all">
            session_id: {session_id}
          </p>
        )}
        <Link href="/" className="btn-neon mt-8 inline-flex">
          ← Back to catalog
        </Link>
      </div>
    </div>
  );
}
