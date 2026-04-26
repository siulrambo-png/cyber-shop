import { NextResponse } from "next/server";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { productRepository } from "@/lib/products";
import { getSiteUrl } from "@/lib/site";

export const runtime = "nodejs";

type CheckoutItem = { id: string; quantity?: number };

export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      {
        error:
          "Stripe is not configured. Set STRIPE_SECRET_KEY in your environment.",
      },
      { status: 503 },
    );
  }

  let body: { items?: CheckoutItem[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length === 0) {
    return NextResponse.json(
      { error: "At least one item is required" },
      { status: 400 },
    );
  }

  const products = await productRepository.list();
  const productsById = new Map(products.map((p) => [p.id, p]));

  const lineItems = [] as {
    quantity: number;
    price_data: {
      currency: string;
      unit_amount: number;
      product_data: { name: string; description?: string; images?: string[] };
    };
  }[];

  for (const item of items) {
    const product = productsById.get(item.id);
    if (!product) {
      return NextResponse.json(
        { error: `Unknown product: ${item.id}` },
        { status: 400 },
      );
    }
    const quantity = Math.max(1, Math.floor(item.quantity ?? 1));
    lineItems.push({
      quantity,
      price_data: {
        currency: product.currency,
        unit_amount: product.price,
        product_data: {
          name: product.name,
          description: product.description.slice(0, 350),
          images: product.image ? [product.image] : undefined,
        },
      },
    });
  }

  const siteUrl = await getSiteUrl();
  const stripe = getStripe();

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: lineItems,
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
    });

    return NextResponse.json({ id: session.id, url: session.url });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create checkout session";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
