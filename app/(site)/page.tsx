import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-b from-gray-50 to-white flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Refined Luxury
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover meticulously curated items that elevate your lifestyle. Premium quality, timeless design, exceptional craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/collections"
              className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-none hover:bg-gray-800 transition-colors text-lg font-medium"
            >
              Explore Collections
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-none hover:bg-gray-900 hover:text-white transition-all text-lg font-medium"
            >
              Shop All
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Items</h2>
            <p className="text-gray-600 text-lg">
              Handpicked selections that define modern luxury
            </p>
          </div>

          {/* Product Grid Placeholder */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="group cursor-pointer"
              >
                <div className="aspect-square bg-gray-100 rounded-none mb-4 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <span className="text-gray-400 text-lg font-semibold">Product {i}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                  Premium Item {i}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  Luxury collection item
                </p>
                <p className="text-2xl font-bold text-gray-900">$1,299</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center text-gray-900 hover:text-amber-600 transition-colors font-semibold"
            >
              View All Products
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Collections</h2>
            <p className="text-gray-600 text-lg">
              Explore our curated collections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Apparel", "Accessories", "Home & Décor"].map((collection) => (
              <Link
                key={collection}
                href={`/collections/${collection.toLowerCase().replace(" & ", "-")}`}
                className="group relative h-80 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-white text-center px-4">
                    {collection}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Subscribe to our newsletter for exclusive offers and latest collections
          </p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-none focus:outline-none focus:border-amber-600"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-amber-600 text-white font-semibold hover:bg-amber-700 transition-colors rounded-none"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
