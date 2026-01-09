import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, title: "Luxury Face Cream", image: "https://source.unsplash.com/600x600/?cosmetics" },
  { id: 2, title: "Organic Serum", image: "https://source.unsplash.com/600x600/?skincare" },
  { id: 3, title: "Natural Makeup", image: "https://source.unsplash.com/600x600/?makeup" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-soft py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Beauty Inspired by Nature
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Premium cosmetic products crafted with elegance and care.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-10">
            Featured Products
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map(p => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
