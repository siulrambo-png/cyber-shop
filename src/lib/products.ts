import { promises as fs } from "fs";
import path from "path";
import seed from "@/data/products.json";
import type { Product, ProductInput } from "./types";

/**
 * Product repository.
 *
 * Today: products are seeded from `src/data/products.json` and held in
 * memory. In dev (and any local Node runtime) we also persist mutations
 * back to disk so the admin panel survives reloads.
 *
 * Tomorrow: swap `JsonProductRepository` for a database-backed
 * implementation (e.g. Postgres, Supabase, Mongo). Every consumer
 * imports `productRepository` from this module so a single edit here
 * is enough to move from JSON to a real DB.
 */
export interface ProductRepository {
  list(): Promise<Product[]>;
  get(id: string): Promise<Product | null>;
  create(input: ProductInput): Promise<Product>;
  remove(id: string): Promise<boolean>;
}

const DATA_FILE = path.join(process.cwd(), "src", "data", "products.json");

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

class JsonProductRepository implements ProductRepository {
  private cache: Product[] | null = null;
  private writable: boolean | null = null;

  private async load(): Promise<Product[]> {
    if (this.cache) return this.cache;
    try {
      const raw = await fs.readFile(DATA_FILE, "utf8");
      this.cache = JSON.parse(raw) as Product[];
    } catch {
      this.cache = (seed as Product[]).map((p) => ({ ...p }));
    }
    return this.cache;
  }

  /**
   * Best-effort persistence. On read-only file systems (Netlify
   * functions, Vercel edge) this silently falls back to in-memory.
   */
  private async persist(products: Product[]): Promise<void> {
    if (this.writable === false) return;
    try {
      await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf8");
      this.writable = true;
    } catch {
      this.writable = false;
    }
  }

  async list(): Promise<Product[]> {
    const products = await this.load();
    return products.map((p) => ({ ...p }));
  }

  async get(id: string): Promise<Product | null> {
    const products = await this.load();
    const found = products.find((p) => p.id === id);
    return found ? { ...found } : null;
  }

  async create(input: ProductInput): Promise<Product> {
    const products = await this.load();
    const baseId = input.id?.trim() || slugify(input.name) || "product";
    let id = baseId;
    let suffix = 2;
    while (products.some((p) => p.id === id)) {
      id = `${baseId}-${suffix++}`;
    }
    const product: Product = {
      id,
      name: input.name,
      description: input.description,
      price: input.price,
      currency: input.currency || "usd",
      image: input.image,
      tag: input.tag,
      stock: input.stock,
    };
    products.push(product);
    await this.persist(products);
    return { ...product };
  }

  async remove(id: string): Promise<boolean> {
    const products = await this.load();
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) return false;
    products.splice(idx, 1);
    await this.persist(products);
    return true;
  }
}

export const productRepository: ProductRepository = new JsonProductRepository();

export { formatPrice } from "./format";
