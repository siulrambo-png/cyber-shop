export type Product = {
  id: string;
  name: string;
  description: string;
  /** Price in the smallest currency unit (e.g. cents for USD). */
  price: number;
  /** ISO 4217 currency code, lowercased (Stripe convention). */
  currency: string;
  image: string;
  tag: string;
  stock: number;
};

export type ProductInput = Omit<Product, "id"> & { id?: string };
