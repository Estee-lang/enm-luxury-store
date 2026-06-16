import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SAMPLE_PRODUCTS } from "@/data/products";

async function getProducts() {
  // Use local sample products for the homepage featured section.
  return SAMPLE_PRODUCTS.slice(0, 4).map((p) => ({ node: p }));
}

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="bg-[#E8DCCB] min-h-screen text-gray-900">
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-[#A5C1D1] mb-6 tracking-tight">
            Refined Luxury
          </h1>
          <p className="text-xl md:text-2xl text-gray-800 mb-10 max-w-2xl mx-auto">
            Discover meticulously curated items that elevate your lifestyle.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center px-10 py-4 bg-[#A5C1D1] text-white hover:bg-[#8daec0] transition-colors text-lg font-medium"
          >
            Shop the Collection
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-[#fdfaf6]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold text-center mb-16 text-[#E3B9A6]">Featured</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(({ node: product }: any) => (
              <Link href={`/products/${product.handle}`} key={product.id} className="group">
                <div className="aspect-square bg-[#E8DCCB] mb-4 overflow-hidden">
                  <img
                    src={product.featuredImage?.url || "/placeholder.jpg"}
                    alt={product.featuredImage?.altText || product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-lg font-semibold group-hover:text-[#A5C1D1] transition-colors">
                  {product.title}
                </h3>
                <p className="text-xl font-bold text-gray-700">
                  ${parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}