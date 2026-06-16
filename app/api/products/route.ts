import { SAMPLE_PRODUCTS } from "@/data/products";

export async function GET() {
  // In production, fetch from Shopify or database
  return Response.json(SAMPLE_PRODUCTS);
}
