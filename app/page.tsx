'use client';

import { useEffect, useRef, useState } from "react";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import ReviewsSection from "./reviews/ReviewsSection";

/* ─── Farm & Village Theme ───
   Colors:
   - Soil Brown:    #3E2723 / #5D4037
   - Wheat Gold:    #C9A227 / #D4A017
   - Leaf Green:    #4A7C59 / #6B8E23
   - Cream:         #FAF6ED / #F5F0E6
   - Stone:         #6B5B4F / #8C7B6B

   Font: Cormorant Garamond (serif) for headings
         Inter (sans) for body
*/

export default function Home() {
  const featuredProducts = products.slice(0, 3);
  const discounts = [15, 12, 8];

  const [activeIndex, setActiveIndex] = useState(0);
  const categorySliderRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [sliderScrollLeft, setSliderScrollLeft] = useState(0);

  const categories = [
    { 
      image: "/dal.jpeg", 
      name: "Pulses & Lentils", 
      description: "Farm-fresh dals from village fields across India",
      itemCount: 18
    },
    { 
      image: "/datun.jpeg", 
      name: "Rajma & Beans", 
      description: "Himalayan kidney beans from mountain farms",
      itemCount: 12
    },
    { 
      image: "/ghee.jpeg", 
      name: "Pure Ghee & Oils", 
      description: "Hand-churned desi ghee from village dairies",
      itemCount: 9
    },
    { 
      image: "/masale.jpeg", 
      name: "Spices & Masalas", 
      description: "Sun-dried spices from traditional farms",
      itemCount: 24
    }
  ];

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categorySliderRef.current) {
      const scrollAmount = 300;
      categorySliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const slider = categorySliderRef.current;
    if (!slider) return;

    const handleScroll = () => {
      const scrollLeft = slider.scrollLeft;
      const cardWidth = 300;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(newIndex, categories.length - 1));
    };

    slider.addEventListener('scroll', handleScroll);
    return () => slider.removeEventListener('scroll', handleScroll);
  }, []);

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
    const walk = event.clientX - startX;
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
    <div className="min-h-screen bg-[#FAF6ED]">
      {/* Global Styles for Farm Theme */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

        .font-village { font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif; }
        .font-body { font-family: 'Inter', system-ui, -apple-system, sans-serif; }

        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar { display: none; }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .snap-card { scroll-snap-align: start; }

        .grain-texture::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1;
        }

        .hand-underline {
          position: relative;
          display: inline-block;
        }
        .hand-underline::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 3px;
          background: #C9A227;
          border-radius: 2px;
          transform: rotate(-1deg);
        }

        .leaf-pattern {
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 Q40 15 30 30 Q20 15 30 5' fill='none' stroke='%234A7C59' stroke-width='0.5' opacity='0.06'/%3E%3C/svg%3E");
        }
      `}</style>

      <Hero />

      {/* FOUNDER MESSAGE */}
      <section className="relative py-14 md:py-20 px-4 bg-[#F5F0E6] grain-texture overflow-hidden">
        {/* Decorative wheat stalks - desktop only */}
        <div className="hidden md:block absolute top-8 left-4 opacity-10">
          <svg width="60" height="100" viewBox="0 0 60 100" fill="none">
            <path d="M30 100V30" stroke="#8B6914" strokeWidth="2"/>
            <ellipse cx="30" cy="20" rx="5" ry="10" fill="#C9A227" opacity="0.5"/>
            <ellipse cx="22" cy="30" rx="4" ry="8" fill="#C9A227" opacity="0.4" transform="rotate(-20 22 30)"/>
            <ellipse cx="38" cy="30" rx="4" ry="8" fill="#C9A227" opacity="0.4" transform="rotate(20 38 30)"/>
          </svg>
        </div>
        <div className="hidden md:block absolute bottom-8 right-4 opacity-10 rotate-180">
          <svg width="60" height="100" viewBox="0 0 60 100" fill="none">
            <path d="M30 100V30" stroke="#8B6914" strokeWidth="2"/>
            <ellipse cx="30" cy="20" rx="5" ry="10" fill="#C9A227" opacity="0.5"/>
            <ellipse cx="22" cy="30" rx="4" ry="8" fill="#C9A227" opacity="0.4" transform="rotate(-20 22 30)"/>
            <ellipse cx="38" cy="30" rx="4" ry="8" fill="#C9A227" opacity="0.4" transform="rotate(20 38 30)"/>
          </svg>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="flex flex-col md:grid md:grid-cols-[1.1fr_0.9fr_1.2fr] md:items-center gap-8 md:gap-8">

            {/* Left: Text */}
            <div className="order-2 md:order-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                <div className="h-px w-6 bg-[#C9A227]" />
                <span className="text-[10px] md:text-xs font-body font-semibold tracking-[0.25em] uppercase text-[#8B6914]">
                  From Our Fields
                </span>
              </div>

              <h2 className="font-village text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#3E2723] leading-[1.1] mb-4">
                Dadi Ki <span className="hand-underline text-[#6B8E23]">Booti</span>
              </h2>

              <p className="font-body text-[#6B5B4F] text-sm md:text-base leading-relaxed mb-5 max-w-sm mx-auto md:mx-0">
                "Our journey began in the village fields — bringing back the purity, taste, and trust that once filled every grandmother's kitchen."
              </p>

              <a 
                href="/products" 
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4A7C59] text-white font-body font-semibold text-xs md:text-sm rounded-full hover:bg-[#3D6B4A] active:scale-95 transition-all duration-300 shadow-lg shadow-[#4A7C59]/20"
              >
                Explore Our Story
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Center: Founder Image */}
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-2 md:-inset-3 border-2 border-dashed border-[#C9A227]/30 rounded-full animate-[spin_25s_linear_infinite]" />

                <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full border-[5px] border-[#E8DCC8] shadow-2xl shadow-[#3E2723]/10 overflow-hidden bg-[#D7CCC8]">
                  <img
                    src="/ceo.jpeg"
                    alt="Founder of Dadi Ki Booti"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723]/20 to-transparent" />
                </div>

                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 rounded-full shadow-md border border-[#E8DCC8]">
                  <span className="font-village text-[#5D4037] font-bold text-xs">Since 1985</span>
                </div>
              </div>
            </div>

            {/* Right: Details */}
            <div className="order-3 space-y-3 md:space-y-4">
              {[
                "Inspired by mountain villages and traditional Indian values, we deliver pure, natural products made with care.",
                "For us, this is not just business. It is a promise to deliver real flavors and untouched freshness.",
                "In a world of artificial choices, true quality still comes from the village farm."
              ].map((text, i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6B8E23] flex-shrink-0" />
                  <p className="font-body text-xs md:text-sm text-[#6B5B4F] leading-relaxed">{text}</p>
                </div>
              ))}

              <div className="pt-2 border-t border-[#D7CCC8]/50">
                <p className="font-village text-lg md:text-xl font-bold italic text-[#4A7C59]">
                  "Purity is our harvest."
                </p>
                <p className="font-body text-[10px] text-[#8C7B6B] mt-1.5 tracking-wider uppercase font-medium">
                  — Founder, Dadi Ki Booti
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="py-12 md:py-20 px-4 bg-[#FAF6ED] leaf-pattern">
        <div className="container mx-auto">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-6 md:mb-10 gap-3">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <svg className="w-3.5 h-3.5 text-[#6B8E23]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17,8C8,10,5.9,16.17,3.82,21.34L5.71,22l1-2.3A4.49,4.49,0,0,0,8,20C19,20,22,3,22,3,21,5,14,5.25,9,6.25S2,11.5,2,13.5a6.22,6.22,0,0,0,1.75,3.75C7,13,11,9,17,8Z"/>
                </svg>
                <span className="text-[10px] font-body font-bold tracking-[0.2em] uppercase text-[#6B8E23]">
                  Harvest Collection
                </span>
              </div>

              <h2 className="font-village text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#3E2723] leading-tight">
                Browse by <span className="text-[#6B8E23]">Category</span>
              </h2>
              <p className="font-body text-[#8C7B6B] text-xs md:text-sm mt-1.5 max-w-sm mx-auto md:mx-0">
                Straight from village farms to your kitchen
              </p>
            </div>

            <div className="hidden md:flex gap-2">
              {(['left', 'right'] as const).map((dir) => (
                <button 
                  key={dir}
                  onClick={() => scrollCategories(dir)}
                  className="w-9 h-9 rounded-full border-2 border-[#D7CCC8] flex items-center justify-center text-[#8C7B6B] hover:border-[#6B8E23] hover:text-[#4A7C59] hover:bg-[#4A7C59]/5 active:scale-90 transition-all duration-200"
                  aria-label={`Scroll ${dir}`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={dir === 'left' ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div className="relative -mx-4 px-4 md:mx-0 md:px-0">
            <div
              ref={categorySliderRef}
              className="flex gap-3 md:gap-4 overflow-x-auto pb-5 snap-x snap-mandatory scroll-smooth hide-scrollbar cursor-grab active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerLeave}
            >
              {categories.map((category, idx) => (
                <div
                  key={idx}
                  className="snap-card min-w-[240px] sm:min-w-[260px] md:min-w-[280px] flex-shrink-0 group cursor-pointer"
                >
                  <div className="relative bg-white rounded-xl md:rounded-2xl overflow-hidden border border-[#E8DCC8] shadow-sm hover:shadow-lg hover:shadow-[#4A7C59]/10 transition-all duration-500 hover:-translate-y-1">

                    <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-body font-bold text-[#5D4037] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                        {category.itemCount} items
                      </div>

                      <div className="absolute bottom-2.5 left-2.5 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <svg className="w-3.5 h-3.5 text-[#6B8E23]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>

                    <div className="p-3.5 md:p-4">
                      <h3 className="font-village text-base md:text-lg font-bold text-[#3E2723] group-hover:text-[#4A7C59] transition-colors mb-0.5">
                        {category.name}
                      </h3>
                      <p className="font-body text-[11px] md:text-xs text-[#8C7B6B] leading-relaxed line-clamp-2">
                        {category.description}
                      </p>
                      <div className="mt-2.5 h-0.5 w-10 bg-[#C9A227] rounded-full group-hover:w-16 transition-all duration-500" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile scroll dots */}
            <div className="flex md:hidden justify-center mt-3 gap-2">
              {categories.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (categorySliderRef.current) {
                      categorySliderRef.current.scrollTo({
                        left: idx * 260,
                        behavior: 'smooth'
                      });
                    }
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex 
                      ? 'w-5 bg-[#6B8E23]' 
                      : 'w-1.5 bg-[#D7CCC8]'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-[#FAF6ED] to-transparent md:hidden" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-[#FAF6ED] to-transparent md:hidden" />
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-12 md:py-20 px-4 bg-[#F5F0E6]">
        <div className="container mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="h-px w-8 bg-[#C9A227]" />
              <svg className="w-4 h-4 text-[#6B8E23]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
              </svg>
              <div className="h-px w-8 bg-[#C9A227]" />
            </div>

            <h2 className="font-village text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#3E2723] mb-2">
              Village Favorites
            </h2>
            <p className="font-body text-[#8C7B6B] text-xs md:text-sm max-w-md mx-auto mb-4">
              Handpicked bestsellers from our farm to your family
            </p>

            <a
              href="/products"
              className="inline-flex items-center gap-1.5 font-body text-xs md:text-sm font-semibold text-[#4A7C59] hover:text-[#3D6B4A] transition-colors group"
            >
              View all harvest
              <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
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

      {/* BENEFITS / WHY CHOOSE */}
      <section className="relative py-14 md:py-20 px-4 bg-[#FAF6ED] leaf-pattern overflow-hidden">
        <div className="container mx-auto relative z-10">

          <div className="text-center mb-10 md:mb-14">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-10 bg-[#C9A227]" />
              <svg className="w-5 h-5 text-[#6B8E23]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
              </svg>
              <div className="h-px w-10 bg-[#C9A227]" />
            </div>

            <p className="font-body text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase text-[#8B6914] mb-1.5">
              Our Village Promise
            </p>
            <h2 className="font-village text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#3E2723] mb-2">
              Why Choose <span className="text-[#4A7C59]">Dadi Ki Booti</span>?
            </h2>
            <p className="font-body text-[#8C7B6B] text-xs md:text-sm max-w-lg mx-auto">
              From the village soil straight to your home — 
              <span className="text-[#6B8E23] font-semibold"> Purity, Heritage & Trust</span>
            </p>
          </div>

          {/* Mobile: 2x2 grid | Desktop: 4 col */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {[
              {
                num: '1',
                title: '100% Organic',
                subtitle: 'From the Fields',
                desc: 'Sourced from fertile village soils with zero compromises.',
                color: 'emerald',
                icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
                  </svg>
                )
              },
              {
                num: '2',
                title: 'Zero Chemicals',
                subtitle: "Nature's Promise",
                desc: 'Free from pesticides, additives, and preservatives.',
                color: 'amber',
                icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                )
              },
              {
                num: '3',
                title: 'Village Methods',
                subtitle: "Grandma's Wisdom",
                desc: 'Crafted using ancestral techniques for real flavor.',
                color: 'stone',
                icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                )
              },
              {
                num: '4',
                title: 'Farm Direct',
                subtitle: 'No Middlemen',
                desc: 'Sourced directly from village farmers with transparency.',
                color: 'green',
                icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
                  </svg>
                )
              }
            ].map((step, i) => (
              <div 
                key={i}
                className="group relative bg-white rounded-xl md:rounded-2xl p-3.5 md:p-5 border-2 border-[#E8DCC8] hover:border-[#C9A227]/40 transition-all duration-500 hover:shadow-md hover:shadow-[#3E2723]/5 hover:-translate-y-0.5"
              >
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center mb-2.5 md:mb-3 ${
                  step.color === 'emerald' ? 'bg-[#4A7C59]' :
                  step.color === 'amber' ? 'bg-[#B8860B]' :
                  step.color === 'stone' ? 'bg-[#6B5B4F]' :
                  'bg-[#556B2F]'
                }`}>
                  <span className="font-village text-sm md:text-base font-bold text-white">{step.num}</span>
                </div>

                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center mb-2 ${
                  step.color === 'emerald' ? 'bg-[#4A7C59]/10 text-[#4A7C59]' :
                  step.color === 'amber' ? 'bg-[#B8860B]/10 text-[#B8860B]' :
                  step.color === 'stone' ? 'bg-[#6B5B4F]/10 text-[#6B5B4F]' :
                  'bg-[#556B2F]/10 text-[#556B2F]'
                }`}>
                  {step.icon}
                </div>

                <h3 className="font-village text-base md:text-lg font-bold text-[#3E2723] mb-0.5">
                  {step.title}
                </h3>
                <p className="font-body text-[10px] md:text-[11px] font-bold tracking-wider uppercase text-[#8B6914] mb-1.5">
                  {step.subtitle}
                </p>
                <p className="font-body text-[11px] md:text-xs text-[#8C7B6B] leading-relaxed">
                  {step.desc}
                </p>

                <div className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  step.color === 'emerald' ? 'bg-[#4A7C59]' :
                  step.color === 'amber' ? 'bg-[#B8860B]' :
                  step.color === 'stone' ? 'bg-[#6B5B4F]' :
                  'bg-[#556B2F]'
                }`} />
              </div>
            ))}
          </div>

          {/* Bottom tagline */}
          <div className="mt-10 md:mt-14 text-center">
            <div className="inline-block relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-[#4A7C59]/10 via-[#C9A227]/10 to-[#4A7C59]/10 rounded-xl blur-md" />
              <div className="relative bg-white border-2 border-[#E8DCC8] rounded-xl md:rounded-2xl px-5 py-3 md:px-8 md:py-5 shadow-lg">
                <p className="font-village text-lg md:text-xl font-bold text-[#3E2723]">
                  <span className="text-[#4A7C59]">"The Authentic Taste of Heritage,</span>
                  <span className="text-[#B8860B]"> Delivered to Your Doorstep"</span>
                </p>
                <p className="font-body text-[10px] md:text-xs text-[#8C7B6B] mt-1.5">
                  Bringing nature's finest from village farms to your family
                </p>

                <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#C9A227] rounded-tl-sm" />
                <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-[#C9A227] rounded-tr-sm" />
                <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-[#C9A227] rounded-bl-sm" />
                <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#C9A227] rounded-br-sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection/>

      {/* APP BANNER */}
      <div className="w-full py-10 md:py-14 px-4 bg-[#F5F0E6] flex items-center justify-center">
        <div className="relative w-full max-w-3xl overflow-hidden rounded-xl md:rounded-2xl border-2 border-[#E8DCC8] shadow-xl bg-[#EDE8DC] aspect-[16/6]">
          <img 
            src="/app-banner.png"
            alt="Download Dadi Ki Booti Mobile App" 
            className="w-full h-full object-cover object-center"
          />

          <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#C9A227]/40 rounded-tl-sm" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#C9A227]/40 rounded-tr-sm" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#C9A227]/40 rounded-bl-sm" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#C9A227]/40 rounded-br-sm" />
        </div>
      </div>

      {/* MAP */}
      <div className="w-full bg-[#FAF6ED]">
        <div className="container mx-auto px-4 pt-4 pb-2">
          <div className="flex items-center gap-2">
            <svg className="w-3.5 h-3.5 text-[#6B8E23]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="font-body text-[10px] font-semibold text-[#6B5B4F] uppercase tracking-wider">
              Find Us in Faridabad
            </span>
          </div>
        </div>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.1447038161587!2d77.3149830!3d28.4901840!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce761d7b1aa2d%3A0x6b10a4e72bd58cf9!2sFaridabad%2C%20Haryana!5e0!3m2!1sen!2sin!4v1715880000000!5m2!1sen!2sin" 
          width="100%" 
          height="320" 
          className="border-0 block grayscale-[20%] hover:grayscale-0 transition-all duration-500"
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}