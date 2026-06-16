import { SAMPLE_PRODUCTS } from "@/data/products";

export async function GET(req: Request, context: any) {
  // `context.params` may be a Promise or an object depending on Next.js internals.
  const params = typeof context?.params?.then === "function"
    ? await context.params
    : context?.params;

  const slug = params?.slug as string | undefined;

  const product = SAMPLE_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }

  return Response.json(product);
}
