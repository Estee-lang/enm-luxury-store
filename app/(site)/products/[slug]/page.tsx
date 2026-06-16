"use client";

import { useEffect, useState } from "react";
import { Product, CartItem } from "@/types";
import { Button, Badge, Skeleton } from "@/components/ui";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import { ShoppingCart, Heart } from "lucide-react";

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${params.slug}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.slug]);

  const handleAddToCart = () => {
    if (!product) return;

    const cartItem: CartItem = {
      id: `${product.id}-${selectedVariant || "default"}`,
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity,
    };

    addItem(cartItem);
    alert("✅ Added to cart!");
    setQuantity(1);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Skeleton className="aspect-square" />
          <div>
            <Skeleton className="h-8 mb-4 w-3/4" />
            <Skeleton className="h-10 mb-6 w-1/3" />
            <Skeleton className="h-20 mb-6 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-600 text-lg">Product not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="aspect-square bg-gray-100 mb-4 overflow-hidden rounded-none">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${product.title} ${i}`}
                  className="aspect-square bg-gray-100 cursor-pointer hover:opacity-75 transition-opacity rounded-none"
                />
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="mb-4 flex gap-2">
            {product.featured && <Badge variant="default">Featured</Badge>}
            {!product.inStock && <Badge variant="destructive">Out of Stock</Badge>}
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>
          <p className="text-3xl font-bold text-gray-900 mb-2">
            {formatPrice(product.price)}
          </p>
          {product.originalPrice && (
            <p className="text-lg text-gray-500 line-through mb-6">
              {formatPrice(product.originalPrice)}
            </p>
          )}

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-6">
              <p className="font-semibold mb-3">Select {product.variants[0].option}</p>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v.id)}
                    disabled={!v.inStock}
                    className={`px-4 py-2 border rounded-none transition-colors ${
                      selectedVariant === v.id
                        ? "bg-gray-900 text-white border-gray-900"
                        : "border-gray-300 text-gray-900 hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                    }`}
                  >
                    {v.value}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <p className="font-semibold mb-3">Quantity</p>
            <div className="flex items-center gap-4 w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 border border-gray-300 hover:bg-gray-100 transition-colors rounded-none"
              >
                −
              </button>
              <span className="text-xl font-semibold w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 border border-gray-300 hover:bg-gray-100 transition-colors rounded-none"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="flex gap-4 mb-8">
            <Button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 flex items-center justify-center gap-2 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={20} />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </Button>
            <Button variant="outline" className="px-6 py-4">
              <Heart size={20} />
            </Button>
          </div>

          {/* Product Details */}
          <div className="border-t pt-6 space-y-3">
            <div>
              <p className="text-sm text-gray-600">
                <strong>SKU:</strong> {product.sku}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">
                <strong>Category:</strong> {product.category}
              </p>
            </div>
            {product.tags.length > 0 && (
              <div>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Tags:</strong>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
