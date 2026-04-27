"use client";

import { useRef } from "react";
import dynamic from 'next/dynamic';
import { ShoppingBag } from "lucide-react";
import { HeroSection } from "./components/home/HeroSection";
import { BenefitsSection } from "./components/home/BenefitsSection";
import { HowToUseSection } from "./components/home/HowToUseSection";
import { SocialMediaSection } from "./components/home/SocialMediaSection";

const TestimonialsSection = dynamic(
  () => import("./components/home/TestimonialsSection").then(m => m.TestimonialsSection),
  { loading: () => <div className="h-64" />, ssr: false }
);

const OrderWizard = dynamic(
  () => import("./components/order/OrderWizard").then(m => m.OrderWizard),
  { loading: () => <div className="h-96" />, ssr: false }
);

export default function Home() {
  const orderSectionRef = useRef<HTMLDivElement>(null);

  const scrollToOrder = () => {
    orderSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FDF6F9]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-stone-100">
        <div className="max-w-2xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-rose-500 rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-white text-xs font-black">س</span>
            </div>
            <div>
              <p className="text-sm font-black text-stone-900 leading-none">سندرين</p>
            </div>
          </div>

          <button
            onClick={scrollToOrder}
            className="bg-rose-500 active:bg-rose-600 text-white text-xs font-bold py-2 px-4 rounded-xl flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>اطلبي الآن</span>
          </button>
        </div>
      </header>

      {/* SECTIONS - Unified Design */}
      <main className="max-w-2xl mx-auto">
        <HeroSection onScrollToOrder={scrollToOrder} />
        <BenefitsSection />
        <HowToUseSection />
        <div id="reviews">
          <TestimonialsSection />
        </div>
        <SocialMediaSection />
        <div ref={orderSectionRef} id="order">
          <OrderWizard />
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-stone-400 py-6 px-4">
        <div className="text-center">
          <div className="w-7 h-7 bg-rose-500 rounded-xl flex items-center justify-center mx-auto mb-2">
            <span className="text-white text-xs font-black">س</span>
          </div>
          <p className="text-xs font-black text-stone-300">سندرين</p>
          <p className="text-[9px] text-stone-500 mt-1">جمال يبدأ من الطبيعة</p>
        </div>
      </footer>
    </div>
  );
}
