export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Product: {params.slug}</h1>
      <div className="text-gray-600">
        <p>Product detail page — connect to Shopify API or database here</p>
        <p className="mt-4">
          Features to implement: product images, variants, description, reviews, add to cart, related products
        </p>
      </div>
    </div>
  );
}
