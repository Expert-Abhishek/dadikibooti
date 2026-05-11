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
           <section className="py-20 md:py-28 px-4 bg-[#FDF8F0] relative overflow-hidden">
        {/* Background Ethnic Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
            50% { box-shadow: 0 0 0 15px rgba(16, 185, 129, 0); }
          }
          @keyframes draw-line {
            from { stroke-dashoffset: 1000; }
            to { stroke-dashoffset: 0; }
          }
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes ethnic-border {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-float { animation: float 3s ease-in-out infinite; }
          .animate-float-delay-1 { animation: float 3s ease-in-out 0.5s infinite; }
          .animate-float-delay-2 { animation: float 3s ease-in-out 1s infinite; }
          .animate-float-delay-3 { animation: float 3s ease-in-out 1.5s infinite; }
          .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
          .animate-draw-line { 
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
            animation: draw-line 2s ease-out forwards;
          }
          .animate-spin-slow { animation: spin-slow 20s linear infinite; }
          .animate-fade-in-up {
            opacity: 0;
            animation: fade-in-up 0.8s ease-out forwards;
          }
          .delay-100 { animation-delay: 0.1s; }
          .delay-200 { animation-delay: 0.2s; }
          .delay-300 { animation-delay: 0.3s; }
          .delay-400 { animation-delay: 0.4s; }
          .ethnic-gradient-border {
            background: linear-gradient(90deg, #059669, #d97706, #0891b2, #059669);
            background-size: 300% 300%;
            animation: ethnic-border 4s ease infinite;
          }
          .card-hover-ethnic {
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .card-hover-ethnic:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
          }
        `}</style>

        <div className="container mx-auto relative z-10">
          {/* Header with Ethnic Decoration */}
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-amber-600" />
              <svg width="32" height="32" viewBox="0 0 32 32" className="animate-spin-slow text-amber-600">
                <path d="M16 0L20 12L32 16L20 20L16 32L12 20L0 16L12 12Z" fill="currentColor"/>
              </svg>
              <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-amber-600" />
            </div>
            <p className="text-sm uppercase tracking-[0.4em] text-amber-700 font-bold mb-3">Our Sacred Journey</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
              Why Choose <span className="text-emerald-700">Dadi Ki Booti</span>?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              A journey from the sacred mountains to your home — 
              <span className="text-amber-700 font-semibold">शुद्धता, परंपरा और विश्वास</span>
            </p>
          </div>

          {/* Ethnic Roadmap Timeline */}
          <div className="relative max-w-6xl mx-auto">

            {/* SVG Connecting Path with Animation */}
            <svg className="hidden lg:block absolute top-1/2 left-0 right-0 w-full h-24 -translate-y-1/2 z-0" preserveAspectRatio="none">
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="33%" stopColor="#d97706" />
                  <stop offset="66%" stopColor="#0891b2" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
              <path 
                d="M 50 48 Q 250 20, 450 48 T 850 48 T 1250 48" 
                stroke="url(#pathGradient)" 
                strokeWidth="3" 
                fill="none"
                strokeLinecap="round"
                className="animate-draw-line"
                style={{ strokeDasharray: 1000, strokeDashoffset: 0 }}
              />
              <circle cx="250" cy="35" r="4" fill="#d97706" className="animate-pulse-glow" />
              <circle cx="650" cy="35" r="4" fill="#0891b2" className="animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
              <circle cx="1050" cy="35" r="4" fill="#059669" className="animate-pulse-glow" style={{ animationDelay: '1s' }} />
            </svg>

            {/* Steps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">

              {/* Step 1: 100% Natural */}
              <div className="animate-fade-in-up delay-100">
                <div className="card-hover-ethnic bg-white rounded-[2rem] p-6 shadow-lg border-2 border-emerald-100 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-50 rounded-bl-[3rem] -mr-4 -mt-4 transition-all group-hover:scale-110" />
                  <div className="relative flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-xl animate-pulse-glow relative z-10">
                      <span className="text-3xl font-bold text-white">१</span>
                      <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-spin-slow" style={{ animationDuration: '10s' }} />
                    </div>
                  </div>
                  <div className="text-center relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-100 transition-colors animate-float">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-600">
                        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">100% Natural</h3>
                     <h3 className="text-l font-bold text-orange-900 mb-2">पूरी तरह प्राकृतिक</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">

Pure and natural ingredients. पहाड़ों की मिट्टी की असली ताकत, बिना किसी मिलावट के।</p>
                    <div className="ethnic-gradient-border h-1 rounded-full w-16 mx-auto" />
                  </div>
                </div>
                <div className="hidden lg:flex justify-center mt-4">
                  <svg width="40" height="24" viewBox="0 0 40 24" className="text-emerald-400 animate-bounce">
                    <path d="M0 12h30M25 5l8 7-8 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </div>
              </div>

              {/* Step 2: No Chemicals */}
              <div className="animate-fade-in-up delay-200">
                <div className="card-hover-ethnic bg-white rounded-[2rem] p-6 shadow-lg border-2 border-amber-100 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-20 h-20 bg-amber-50 rounded-br-[3rem] -ml-4 -mt-4 transition-all group-hover:scale-110" />
                  <div className="relative flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-xl animate-pulse-glow relative z-10" style={{ animationDelay: '0.5s' }}>
                      <span className="text-3xl font-bold text-white">२</span>
                      <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-spin-slow" style={{ animationDuration: '12s', animationDirection: 'reverse' }} />
                    </div>
                  </div>
                  <div className="text-center relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-100 transition-colors animate-float-delay-1">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-600">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No Chemicals</h3>
                      <h3 className="text-l font-bold text-orange-900 mb-2">कोई रसायन नहीं</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">

Absolutely free from harmful chemicals. कोई preservative नहीं, कोई artificial additive नहीं।</p>
                    <div className="ethnic-gradient-border h-1 rounded-full w-16 mx-auto" />
                  </div>
                </div>
                <div className="hidden lg:flex justify-center mt-4">
                  <svg width="40" height="24" viewBox="0 0 40 24" className="text-amber-400 animate-bounce" style={{ animationDelay: '0.2s' }}>
                    <path d="M0 12h30M25 5l8 7-8 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </div>
              </div>

              {/* Step 3: Traditional Methods */}
              <div className="animate-fade-in-up delay-300">
                <div className="card-hover-ethnic bg-white rounded-[2rem] p-6 shadow-lg border-2 border-cyan-100 relative overflow-hidden group">
                  <div className="absolute bottom-0 right-0 w-20 h-20 bg-cyan-50 rounded-tl-[3rem] -mr-4 -mb-4 transition-all group-hover:scale-110" />
                  <div className="relative flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-700 flex items-center justify-center shadow-xl animate-pulse-glow relative z-10" style={{ animationDelay: '1s' }}>
                      <span className="text-3xl font-bold text-white">३</span>
                      <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-spin-slow" style={{ animationDuration: '15s' }} />
                    </div>
                  </div>
                  <div className="text-center relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-cyan-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-cyan-100 transition-colors animate-float-delay-2">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan-600">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Traditional Methods</h3>
                             <h3 className="text-l font-bold text-orange-900 mb-2">देसी तरीके, दादी के नुस्खे</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">

Prepared using traditional and desi techniques — वही स्वाद, वही पोषण, जो दादी के ज़माने में था।</p>
                    <div className="ethnic-gradient-border h-1 rounded-full w-16 mx-auto" />
                  </div>
                </div>
                <div className="hidden lg:flex justify-center mt-4">
                  <svg width="40" height="24" viewBox="0 0 40 24" className="text-cyan-400 animate-bounce" style={{ animationDelay: '0.4s' }}>
                    <path d="M0 12h30M25 5l8 7-8 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </div>
              </div>

              {/* Step 4: सीधे गांव से */}
              <div className="animate-fade-in-up delay-400">
                <div className="card-hover-ethnic bg-white rounded-[2rem] p-6 shadow-lg border-2 border-emerald-100 relative overflow-hidden group">
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-emerald-50 rounded-tr-[3rem] -ml-4 -mb-4 transition-all group-hover:scale-110" />
                  <div className="relative flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-xl animate-pulse-glow relative z-10" style={{ animationDelay: '1.5s' }}>
                      <span className="text-3xl font-bold text-white">४</span>
                      <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-spin-slow" style={{ animationDuration: '8s', animationDirection: 'reverse' }} />
                    </div>
                  </div>
                  <div className="text-center relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-100 transition-colors animate-float-delay-3">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-600">
                        <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Straight from the Village</h3>
                          <h3 className="text-l font-bold text-orange-900 mb-2"> सीधे गांव से</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">

Bringing the goodness of villages to your home. किसान से सीधे, बिना किसी बिचौलिये के।</p>
                    <div className="ethnic-gradient-border h-1 rounded-full w-16 mx-auto" />
                  </div>

                </div>
                  <div className="hidden lg:flex justify-center mt-4">
                  <svg width="40" height="24" viewBox="0 0 40 24" className="text-emerald-400 animate-bounce">
                    <path d="M0 12h30M25 5l8 7-8 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Ethnic Tagline Banner */}
          <div className="mt-20 text-center">
            <div className="inline-block relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-200 via-amber-200 to-emerald-200 rounded-[2rem] opacity-50 blur-xl" />
              <div className="relative bg-white border-2 border-amber-200 rounded-[2rem] px-10 py-6 shadow-xl">
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  <span className="text-3xl">🌾</span>
                  <div className="text-center">
                    <p className="text-2xl md:text-3xl font-bold text-slate-800">
                      <span className="text-emerald-700">"गांव की सच्ची पहचान,</span>
                      <span className="text-amber-600"> अब आपके घर तक!"</span>
                    </p>
                    <p className="text-sm text-slate-500 mt-2 font-medium tracking-wide">Bringing nature's goodness to your family</p>
                  </div>
                  <span className="text-3xl">🏠</span>
                </div>
                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-amber-400 rounded-tl-xl" />
                <div className="absolute -top-2 -right-2 w-8 h-8 border-t-4 border-r-4 border-amber-400 rounded-tr-xl" />
                <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-4 border-l-4 border-amber-400 rounded-bl-xl" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-amber-400 rounded-br-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>  
    </div>
  );
}
