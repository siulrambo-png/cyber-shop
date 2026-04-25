import { NextResponse } from "next/server";
import { productRepository } from "@/lib/products";
import type { ProductInput } from "@/lib/types";

export const runtime = "nodejs";

export async function GET() {
  const products = await productRepository.list();
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  let body: Partial<ProductInput>;
  try {
    body = (await request.json()) as Partial<ProductInput>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const errors: string[] = [];
  if (!body.name?.trim()) errors.push("name is required");
  if (!body.description?.trim()) errors.push("description is required");
  if (typeof body.price !== "number" || body.price <= 0)
    errors.push("price must be a positive number (in cents)");
  if (!body.image?.trim()) errors.push("image url is required");
  if (!body.tag?.trim()) errors.push("tag is required");
  if (typeof body.stock !== "number" || body.stock < 0)
    errors.push("stock must be a non-negative number");

  if (errors.length) {
    return NextResponse.json(
      { error: "Validation failed", details: errors },
      { status: 400 },
    );
  }

  const product = await productRepository.create({
    name: body.name!.trim(),
    description: body.description!.trim(),
    price: body.price!,
    currency: (body.currency || "usd").toLowerCase(),
    image: body.image!.trim(),
    tag: body.tag!.trim(),
    stock: body.stock!,
  });

  return NextResponse.json({ product }, { status: 201 });
}
