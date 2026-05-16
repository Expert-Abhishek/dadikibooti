import React from 'react';

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: "Ananya Sharma",
      location: "Delhi",
      product: "Pure Bilona Ghee",
      rating: 5,
      date: "2 weeks ago",
      initials: "AS",
      bgColor: "bg-emerald-50 text-emerald-700",
      comment: "The aroma takes me straight back to my childhood summers at grandma’s house. It doesn't feel heavy at all, just pure, grainy, gold goodness. Absolutely incredible quality!"
    },
    {
      id: 2,
      name: "Rajesh Malhotra",
      location: "Mumbai",
      product: "Organic Rajma",
      rating: 5,
      date: "3 days ago",
      initials: "RM",
      bgColor: "bg-amber-50 text-amber-700",
      comment: "You can instantly tell these aren't your typical store-bought kidney beans. They cook beautifully, absorb the spices natively, and taste exceptionally fresh. No chemical aftertaste!"
    },
    {
      id: 3,
      name: "Dr. Kavita Rao",
      location: "Bangalore",
      product: "Organic Turmeric Powder",
      rating: 5,
      date: "1 month ago",
      initials: "KR",
      bgColor: "bg-cyan-50 text-cyan-700",
      comment: "As a nutritionist, I am incredibly picky about sourcing. The rich color and intense curcumin aroma of this turmeric prove its purity. It has become a daily staple in my immunity lattes."
    }
  ];

  return (
    <section className="py-20 md:py-28 px-4 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.4em] text-emerald-700 font-bold mb-3">Real Experiences</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Loved Across Homes
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            See how families are experiencing the unfiltered purity, nutrition, and traditional taste of our products.
          </p>

          {/* Quick Stats Trust Badge */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm font-semibold text-slate-700 bg-white inline-flex px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="text-amber-500 text-lg">★</span>
              <span>4.9/5 Average Rating</span>
            </div>
            <div className="hidden sm:block h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-1.5">
              <span>Verified Buyers Only</span>
            </div>
          </div>
        </div>

        {/* Reviews Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-white rounded-[2rem] p-8 shadow-md border border-slate-100 flex flex-col justify-between hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div>
                {/* Top Row: Star Rating & Date */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} className="text-lg">★</span>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400 font-medium">{review.date}</span>
                </div>

                {/* Verified Product Tag */}
                <div className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-full mb-5">
                  <span className="text-emerald-600 text-sm leading-none">✓</span>
                  <span>Verified User: </span>
                  <span className="text-emerald-800 font-semibold">{review.product}</span>
                </div>

                {/* Review Message Text */}
                <p className="text-slate-600 text-base leading-relaxed italic mb-6">
                  "{review.comment}"
                </p>
              </div>

              {/* User Profile Footer Footer */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-50">
                <div className={`w-12 h-12 rounded-full font-bold text-sm flex items-center justify-center shadow-inner shrink-0 ${review.bgColor}`}>
                  {review.initials}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 leading-tight group-hover:text-emerald-700 transition-colors">
                    {review.name}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Verified Buyer, {review.location}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}