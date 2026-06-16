# 🏗️ Full E-Commerce Implementation Roadmap

Your luxury store is architecturally sound. Here's **exactly** what you need to add to go from static to fully functional.

---

## PHASE 1: Connect a Commerce Backend

Choose ONE:

### Option A: Shopify (Fastest, Managed)
**Pros**: Inventory, payments, shipping handled for you. **Cons**: Vendor fees.

**1. Set up Shopify**
- Create free Shopify dev store: https://shopify.dev/apps/getting-started
- Get API credentials (Storefront API + Access Token)
- Add to `.env.local`:
  ```
  NEXT_PUBLIC_SHOPIFY_STORE_URL=your-store.myshopify.com
  NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-token
  ```

**2. Install Shopify client**
```bash
npm install @shopify/storefront-api-client graphql
```

**3. Create `lib/shopify.ts`**
```typescript
import { createStorefrontApiClient } from '@shopify/storefront-api-client';

export const shopifyClient = createStorefrontApiClient({
  storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_URL!,
  apiVersion: '2024-01',
  accessToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN!,
});

export async function getProducts() {
  const response = await shopifyClient.request(`
    query {
      products(first: 10) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice { amount }
            }
            images(first: 1) {
              edges {
                node { url }
              }
            }
          }
        }
      }
    }
  `);
  return response.data.products.edges.map((edge: any) => ({
    id: edge.node.id,
    title: edge.node.title,
    slug: edge.node.handle,
    price: parseFloat(edge.node.priceRange.minVariantPrice.amount),
    image: edge.node.images.edges[0]?.node.url,
  }));
}

export async function getProductBySlug(slug: string) {
  const response = await shopifyClient.request(`
    query {
      productByHandle(handle: "${slug}") {
        id
        title
        description
        handle
        priceRange {
          minVariantPrice { amount }
          maxVariantPrice { amount }
        }
        images(first: 10) {
          edges {
            node { url }
          }
        }
        variants(first: 10) {
          edges {
            node {
              id
              title
              priceV2 { amount }
              selectedOptions {
                name
                value
              }
            }
          }
        }
      }
    }
  `);
  return response.data.productByHandle;
}
```

### Option B: Custom Backend (Full Control)
**Pros**: Complete flexibility. **Cons**: Manage everything yourself.

**1. Set up Node.js API** (optional, use if you want full control)
```bash
npm install express cors dotenv prisma @prisma/client
npx prisma init
```

**2. Add sample products in `data/products.ts`**
```typescript
import { Product } from "@/types";

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Silk Cashmere Sweater",
    description: "Premium Italian silk-cashmere blend",
    image: "https://via.placeholder.com/500",
    images: ["https://via.placeholder.com/500"],
    price: 1299,
    slug: "silk-cashmere-sweater",
    category: "apparel",
    tags: ["premium", "wool"],
    inStock: true,
    sku: "SCS-001",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  // ... more products
];
```

**3. Create API route `app/api/products/route.ts`**
```typescript
import { SAMPLE_PRODUCTS } from "@/data/products";

export async function GET() {
  return Response.json(SAMPLE_PRODUCTS);
}
```

---

## PHASE 2: Implement Product Listing Page

Update `app/(site)/products/page.tsx`:

```typescript
"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types";
import { Input, Select, Button } from "@/components/ui";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data);
        setFiltered(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;

    // Filter by search
    if (search) {
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by category
    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    // Sort
    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    setFiltered(result);
  }, [search, category, sort, products]);

  if (loading) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Shop All Products</h1>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="apparel">Apparel</option>
          <option value="accessories">Accessories</option>
          <option value="home">Home & Décor</option>
        </Select>
        <Select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </Select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <Link key={product.id} href={`/products/${product.slug}`}>
            <div className="group cursor-pointer">
              <div className="aspect-square bg-gray-100 mb-4 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                {product.title}
              </h3>
              <p className="text-gray-600 text-sm mb-2">{product.description}</p>
              <p className="text-xl font-bold text-gray-900">
                ${product.price.toLocaleString()}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No products found.</p>
        </div>
      )}
    </div>
  );
}
```

---

## PHASE 3: Build Product Detail Pages

Update `app/(site)/products/[slug]/page.tsx`:

```typescript
"use client";

import { useEffect, useState } from "react";
import { Product, CartItem } from "@/types";
import { Button, Badge } from "@/components/ui";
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
    alert("Added to cart!");
  };

  if (loading) return <div className="p-12 text-center">Loading...</div>;
  if (!product) return <div className="p-12 text-center">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="aspect-square bg-gray-100 mb-4">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${product.title} ${i}`}
                className="aspect-square bg-gray-100 cursor-pointer hover:opacity-75"
              />
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="mb-4">
            {product.featured && <Badge variant="default">Featured</Badge>}
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
          <p className="text-2xl font-bold text-gray-900 mb-6">
            {formatPrice(product.price)}
          </p>

          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-6">
              <p className="font-semibold mb-3">Select Size</p>
              <div className="flex gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v.id)}
                    className={`px-4 py-2 border rounded-none transition-colors ${
                      selectedVariant === v.id
                        ? "bg-gray-900 text-white border-gray-900"
                        : "border-gray-300 text-gray-900 hover:border-gray-900"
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
                className="px-4 py-2 border border-gray-300 hover:bg-gray-100"
              >
                −
              </button>
              <span className="text-xl font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 border border-gray-300 hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="flex gap-4 mb-8">
            <Button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 py-4 text-lg"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </Button>
            <Button variant="outline" className="px-6 py-4">
              <Heart size={20} />
            </Button>
          </div>

          {/* Details */}
          <div className="border-t pt-6">
            <p className="text-sm text-gray-600 mb-3">
              <strong>SKU:</strong> {product.sku}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Availability:</strong>{" "}
              {product.inStock ? (
                <span className="text-green-600">In Stock</span>
              ) : (
                <span className="text-red-600">Out of Stock</span>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
```

**Create `app/api/products/[slug]/route.ts`**:
```typescript
import { SAMPLE_PRODUCTS } from "@/data/products";

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const product = SAMPLE_PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }
  return Response.json(product);
}
```

---

## PHASE 4: Add Cart Persistence

Update `store/cart.ts` to sync with localStorage:

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Cart } from "@/types";

interface CartStore {
  cart: Cart;
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
}

const initialCart: Cart = {
  items: [],
  totalPrice: 0,
  totalQuantity: 0,
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: initialCart,

      addItem: (item: CartItem) => {
        const { cart } = get();
        const existingItem = cart.items.find((ci) => ci.id === item.id);

        let updatedItems: CartItem[];
        if (existingItem) {
          updatedItems = cart.items.map((ci) =>
            ci.id === item.id ? { ...ci, quantity: ci.quantity + item.quantity } : ci
          );
        } else {
          updatedItems = [...cart.items, item];
        }

        const totalPrice = updatedItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);
        const totalQuantity = updatedItems.reduce((sum, ci) => sum + ci.quantity, 0);

        set({
          cart: {
            items: updatedItems,
            totalPrice,
            totalQuantity,
          },
        });
      },

      removeItem: (itemId: string) => {
        const { cart } = get();
        const updatedItems = cart.items.filter((ci) => ci.id !== itemId);
        const totalPrice = updatedItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);
        const totalQuantity = updatedItems.reduce((sum, ci) => sum + ci.quantity, 0);

        set({
          cart: {
            items: updatedItems,
            totalPrice,
            totalQuantity,
          },
        });
      },

      updateQuantity: (itemId: string, quantity: number) => {
        const { cart } = get();
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }

        const updatedItems = cart.items.map((ci) =>
          ci.id === itemId ? { ...ci, quantity } : ci
        );
        const totalPrice = updatedItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);
        const totalQuantity = updatedItems.reduce((sum, ci) => sum + ci.quantity, 0);

        set({
          cart: {
            items: updatedItems,
            totalPrice,
            totalQuantity,
          },
        });
      },

      clearCart: () => {
        set({ cart: initialCart });
      },
    }),
    {
      name: "cart-storage",
    }
  )
);
```

**Install zustand persist:**
```bash
npm install zustand
```

---

## PHASE 5: Add Stripe Checkout

**1. Install Stripe**
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js stripe
```

**2. Add keys to `.env.local`**
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

**3. Create `app/api/checkout/route.ts`**
```typescript
import Stripe from "stripe";
import { CartItem } from "@/types";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  const { items, successUrl, cancelUrl } = await req.json();

  const lineItems = items.map((item: CartItem) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.title,
        images: [item.image],
      },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: item.quantity,
  }));

  const session = await stripe.checkout.sessions.create({
    line_items: lineItems,
    mode: "payment",
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  return Response.json({ sessionId: session.id });
}
```

**4. Create checkout component in `components/cart/CheckoutButton.tsx`**
```typescript
"use client";

import { loadStripe } from "@stripe/stripe-js";
import { Button } from "@/components/ui";
import { CartItem } from "@/types";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export const CheckoutButton = ({ items }: { items: CartItem[] }) => {
  const handleCheckout = async () => {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items,
        successUrl: `${window.location.origin}/order-success`,
        cancelUrl: `${window.location.origin}/cart`,
      }),
    });

    const { sessionId } = await response.json();
    const stripe = await stripePromise;
    await stripe?.redirectToCheckout({ sessionId });
  };

  return (
    <Button onClick={handleCheckout} className="w-full py-4">
      Proceed to Stripe Checkout
    </Button>
  );
};
```

---

## PHASE 6: User Authentication (NextAuth)

**1. Install NextAuth.js**
```bash
npm install next-auth@latest
```

**2. Create `lib/auth.ts`**
```typescript
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // TODO: Replace with real user lookup & password check
        if (credentials?.email === "demo@example.com" && credentials?.password === "password") {
          return {
            id: "1",
            email: credentials.email,
            name: "Demo User",
          };
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
};
```

**3. Create `app/api/auth/[...nextauth]/route.ts`**
```typescript
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

---

## PHASE 7: Quick Start Commands

To start building with the roadmap above:

**1. Create sample data**
```bash
mkdir -p data
# Add sample products to data/products.ts
```

**2. Create API routes**
```bash
mkdir -p app/api/products
# Create app/api/products/route.ts and [slug]/route.ts
```

**3. Update product pages**
```bash
# Update app/(site)/products/page.tsx and [slug]/page.tsx
```

**4. Test locally**
```bash
npm run dev
# Visit http://localhost:3000/products
```

**5. Deploy**
```bash
vercel deploy
```

---

## Next Steps Checklist

- [ ] Choose backend (Shopify vs custom)
- [ ] Create/add product data
- [ ] Implement Phase 2 (product listing)
- [ ] Implement Phase 3 (product detail)
- [ ] Test cart functionality
- [ ] Add Stripe checkout
- [ ] Add user auth
- [ ] Deploy to Vercel
- [ ] Set up analytics
- [ ] Launch 🚀

Pick the phase you want to start with, and I can implement it for you!
