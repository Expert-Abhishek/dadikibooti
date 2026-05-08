import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { Filter } from "lucide-react";

export default function ProductsPage() {
  const discounts = [10, 15, 12, 8, 13, 9]; // Different discounts for products

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            All Products
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover our complete collection of premium Indian specialty foods
          </p>

          {/* Filter & Sort Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="font-semibold text-gray-700">Showing {products.length} products</span>
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200">
              <option>Sort by: Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Best Sellers</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              discount={discounts[idx]}
            />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-12 py-4 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl">
            Load More Products
          </button>
        </div>
      </div>
    </div>
  );
}