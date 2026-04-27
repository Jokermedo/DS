'use client';

import { Star } from 'lucide-react';

const reviewImages = [
  '/reviews/review-1.jpeg',
  '/reviews/review-2.jpeg',
  '/reviews/review-4.jpeg',
  '/reviews/review-5.jpeg',
  '/reviews/review-6.jpeg',
  '/reviews/review-7.jpeg',
  '/reviews/review-8.jpeg',
  '/reviews/review-9.jpeg',
];

export function TestimonialsSection() {
  return (
    <section className="py-6" id="reviews">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-stone-900 mb-2 tracking-tight">آراء العميلات</h2>
          <div className="flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
            ))}
            <span className="text-xs text-stone-500 mr-1 font-medium">(+500 تقييم)</span>
          </div>
        </div>

        {/* Review Images Carousel */}
        <div className="bg-white rounded-3xl p-4 md:p-6 shadow-sm border border-stone-100">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-bold text-stone-900">مراجعات واتساب من عميلاتنا</p>
            <div className="flex gap-1 text-stone-500">
              <span className="text-[10px] font-medium bg-stone-100/80 border border-stone-200 px-2.5 py-1 rounded-full">اسحبي لليمين واليسار ⟷</span>
            </div>
          </div>
          
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <style jsx>{`
              .hide-scrollbar::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            {reviewImages.map((src, idx) => (
              <div 
                key={idx} 
                className="relative flex-none w-[75%] sm:w-[45%] md:w-[30%] aspect-[4/5] sm:aspect-square snap-center rounded-2xl overflow-hidden bg-stone-100 shadow-md border border-stone-100"
              >
                <img
                  src={src}
                  alt={`مراجعة ${idx + 1}`}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

