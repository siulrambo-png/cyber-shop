import Link from "next/link";

type SuccessSearchParams = Promise<{ session_id?: string }>;

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: SuccessSearchParams;
}) {
  const { session_id } = await searchParams;

  return (
    <div className="container-bg py-24">
      <div className="surface-card max-w-2xl mx-auto p-12 text-center">
        <h1 className="section-title">Payment received</h1>
        <span className="accent-underline accent-underline-center" />
        <p className="mt-6 text-white/80 leading-relaxed">
          Your test-mode order has been logged. In a real deployment, a webhook
          would now trigger fulfilment and email confirmation.
        </p>
        {session_id && (
          <p className="mt-6 text-xs text-white/50 break-all">
            session_id: {session_id}
          </p>
        )}
        <Link href="/" className="btn-bg mt-10 inline-flex">
          ← Back to catalog
        </Link>
      </div>
    </div>
  );
}
