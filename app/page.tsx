'use client';

import { PointerEvent, useRef, useState } from "react";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { Leaf, Truck, Star, Shield } from "lucide-react";

export default function Home() {
  const featuredProducts = products.slice(0, 3);
  const discounts = [15, 12, 8]; // Different discounts for featured products

  const categories = [
     { image: "https://img.magnific.com/premium-photo/jasmine-rice-wooden-bowl_48093-645.jpg?w=1480", name: "Pulses", description: "Rich in Protein" },
    { image: "https://img.magnific.com/free-photo/different-lentils-brown-bowl-top-view-black-stone-table_176474-2102.jpg?t=st=1778225542~exp=1778229142~hmac=457a7b61153d455bbe2682365dbddfc085bab326be70e4ad9bdc0b2533ec01bf&w=2000", name: "Rajma", description: "Premium Quality" },
    { image: "https://img.magnific.com/free-photo/red-kidney-beans-small-bowl-place-sack-fabric_1150-35291.jpg?t=st=1778226788~exp=1778230388~hmac=0971fe2952e39842f7342afe99c345fa77140b96b22b72aa088a7352ff78f4d1&w=2000", name: "Organic", description: "100% Natural" },
    { image: "https://img.magnific.com/premium-photo/jasmine-rice-wooden-bowl_48093-645.jpg?w=1480", name: "Grains", description: "Fresh Stock" },
    { image: "https://img.magnific.com/free-photo/different-lentils-brown-bowl-top-view-black-stone-table_176474-2102.jpg?t=st=1778225542~exp=1778229142~hmac=457a7b61153d455bbe2682365dbddfc085bab326be70e4ad9bdc0b2533ec01bf&w=2000", name: "Seeds", description: "Nutrient Dense" },
    { image: "https://img.magnific.com/premium-photo/jasmine-rice-wooden-bowl_48093-645.jpg?w=1480", name: "Spices", description: "Pure & Fresh" },
 
    { image: "https://img.magnific.com/premium-photo/jasmine-rice-wooden-bowl_48093-645.jpg?w=1480", name: "Pulses", description: "Rich in Protein" },
    { image: "https://img.magnific.com/free-photo/different-lentils-brown-bowl-top-view-black-stone-table_176474-2102.jpg?t=st=1778225542~exp=1778229142~hmac=457a7b61153d455bbe2682365dbddfc085bab326be70e4ad9bdc0b2533ec01bf&w=2000", name: "Rajma", description: "Premium Quality" },
    { image: "https://img.magnific.com/free-photo/red-kidney-beans-small-bowl-place-sack-fabric_1150-35291.jpg?t=st=1778226788~exp=1778230388~hmac=0971fe2952e39842f7342afe99c345fa77140b96b22b72aa088a7352ff78f4d1&w=2000", name: "Organic", description: "100% Natural" },
    { image: "https://img.magnific.com/premium-photo/jasmine-rice-wooden-bowl_48093-645.jpg?w=1480", name: "Grains", description: "Fresh Stock" },
    { image: "https://img.magnific.com/free-photo/different-lentils-brown-bowl-top-view-black-stone-table_176474-2102.jpg?t=st=1778225542~exp=1778229142~hmac=457a7b61153d455bbe2682365dbddfc085bab326be70e4ad9bdc0b2533ec01bf&w=2000", name: "Seeds", description: "Nutrient Dense" },
    { image: "https://img.magnific.com/premium-photo/jasmine-rice-wooden-bowl_48093-645.jpg?w=1480", name: "Spices", description: "Pure & Fresh" },
  ];

  const categorySliderRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [sliderScrollLeft, setSliderScrollLeft] = useState(0);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const slider = categorySliderRef.current;
    if (!slider) return;
    setIsDragging(true);
    slider.setPointerCapture(event.pointerId);
    setStartX(event.clientX);
    setSliderScrollLeft(slider.scrollLeft);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !categorySliderRef.current) return;
    const slider = categorySliderRef.current;
    const x = event.clientX;
    const walk = x - startX;
    slider.scrollLeft = sliderScrollLeft - walk;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!categorySliderRef.current) return;
    setIsDragging(false);
    categorySliderRef.current.releasePointerCapture(event.pointerId);
  };

  const handlePointerLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Hero />

      {/* Director Message Section */}
      <section className="py-20 px-45 md:py-28 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr_1.2fr] items-center">
            <div className="max-w-xl">
              <p className="text-sm uppercase tracking-[0.4em] text-emerald-700 font-semibold mb-4">Director Message</p>
              <h2 className="text-5xl md:text-6xl font-semibold tracking-tight text-slate-900 mb-6">Manish Chauhan</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                With over 60 years of experience in the pulses manufacturing and processing industry, I have witnessed how quality, commitment, and innovation play a crucial role in building lasting relationships and a strong reputation.
              </p>
              <a href="/products" className="btn-primary">Explore More</a>
            </div>

            <div className="flex justify-center">
              <div className="relative h-80 w-80 rounded-full border-8 border-emerald-100 bg-emerald-50 shadow-[0_35px_80px_rgba(15,23,42,0.12)] flex items-center justify-center">
                <div className="h-72 w-72 rounded-full bg-slate-200 shadow-inner flex items-center justify-center text-3xl font-bold text-slate-600">
                  <img
                    src="https://cdn.prod.website-files.com/5ec7dad2e6f6295a9e2a23dd/66fcde00cf54d71747a52bac_upwork-profile-photo-tips.jpg"
                    alt="Director Manish Chauhan"
                    className="h-full w-full object-cover rounded-full"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-base text-slate-600 leading-relaxed">
                Our vision at Mangat Ram Dal Mills Pvt. Ltd is to set new benchmarks in the industry by delivering premium-quality pulses that meet global standards.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                We keep our promise with carefully sourced ingredients, modern processing, and a dedication to trusted service for every customer.
              </p>
                <p className="text-base text-slate-600 leading-relaxed">
                Our vision at Mangat Ram Dal Mills Pvt. Ltd is to set new benchmarks in the industry by delivering premium-quality pulses that meet global standards.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                We keep our promise with carefully sourced ingredients, modern processing, and a dedication to trusted service for every customer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 md:py-28 px-4 bg-slate-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">Browse by Category</h2>
            <p className="section-copy mx-auto max-w-2xl text-center mb-8">Explore our curated selection of premium Indian specialty foods</p>
          </div>
          <div className="relative">
            <div
              ref={categorySliderRef}
              className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth md:pr-4 hide-scrollbar drag-scroll"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerLeave}
            >
              {categories.map((category, idx) => (
                <div
                  key={idx}
                  className="snap-start min-w-[240px] flex-shrink-0 group text-center cursor-pointer transition-all duration-300"
                >
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 mb-4 flex items-center justify-center h-32 md:h-40 group-hover:shadow-lg group-hover:scale-105 transition-all duration-300 group-hover:border-emerald-200">
                    <div className="h-24 w-24 md:h-28 md:w-28 rounded-full overflow-hidden border-4 border-emerald-100 shadow-inner">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{category.name}</h3>
                  <p className="text-xs text-slate-600 font-medium">{category.description}</p>
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-50 to-transparent" />
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 md:py-28 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-2">Customer Favorites</h2>
            <p className="section-copy mx-auto max-w-2xl text-center mb-8">Bestselling premium products handpicked by our team</p>
            <a
              href="/products"
              className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:text-emerald-800 transition-colors"
            >
              View all products <span className="text-lg">→</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                discount={discounts[idx]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 px-4 bg-gradient-to-br from-slate-50 to-emerald-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-heading">Why Choose Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="feature-card group">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mb-4 group-hover:bg-emerald-200 transition-colors">
                <Truck className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Fast Delivery</h3>
              <p className="text-slate-600 text-sm">Free delivery on all orders above ₹300</p>
            </div>
            <div className="feature-card group">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-4 group-hover:bg-amber-200 transition-colors">
                <Shield className="w-6 h-6 text-amber-700" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">100% Authentic</h3>
              <p className="text-slate-600 text-sm">Certified organic & authentic products</p>
            </div>
            <div className="feature-card group">
              <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center mb-4 group-hover:bg-cyan-200 transition-colors">
                <Star className="w-6 h-6 text-cyan-700" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Premium Quality</h3>
              <p className="text-slate-600 text-sm">Highest quality grade products only</p>
            </div>
            <div className="feature-card group">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mb-4 group-hover:bg-emerald-200 transition-colors">
                <Leaf className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">100% Natural</h3>
              <p className="text-slate-600 text-sm">No preservatives or chemicals added</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
