'use client';

import { motion } from 'framer-motion';
import { Star, Users, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';

interface HeroSectionProps {
  onScrollToOrder: () => void;
}

export function HeroSection({ onScrollToOrder }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 to-white py-8">
      {/* خلفية بسيطة */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,45,107,0.05),transparent_50%)]" />
      
      <div className="max-w-2xl mx-auto px-4 relative z-10">
        {/* شارة الخصم */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-6"
        >
          <span className="bg-rose-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
            خصم 22% · 360 ج.م بدلاً من 460 ج.م
          </span>
        </motion.div>

        {/* صورة المنتج */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="relative w-48 h-60">
              <img
                src="/product.png"
                alt="سيروم الجمال"
                className="w-full h-full object-contain drop-shadow-lg"
              />
          </div>
        </motion.div>

        {/* النص */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-6"
        >
          <h1 className="text-4xl font-black text-stone-900 mb-2 tracking-tight">
            سيروم الجمال
            <span className="block text-rose-600 text-2xl mt-2 font-medium tracking-normal">
              لمسة واحدة تكفي
            </span>
          </h1>
          <p className="text-stone-500 text-sm">
            سيروم طبيعي 100% يمنح بشرتك نضارة حقيقية خلال أسبوعين
          </p>
        </motion.div>

        {/* الإحصائيات */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center items-center divide-x divide-x-reverse divide-stone-200 mb-8 bg-white/60 backdrop-blur-md rounded-full py-3 border border-white shadow-sm"
        >
          {[
            { v: '4.9', icon: <Star className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />, l: 'تقييم' },
            { v: '+500', icon: <Users className="w-4 h-4 text-stone-600" strokeWidth={1.5} />, l: 'عميلة' },
            { v: '14 يوم', icon: <ShieldCheck className="w-4 h-4 text-stone-600" strokeWidth={1.5} />, l: 'ضمان' },
          ].map((s, i) => (
            <div key={i} className="px-6 flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-sm font-bold text-stone-800">
                {s.icon}
                <span>{s.v}</span>
              </div>
              <p className="text-[10px] text-stone-500 font-medium mt-0.5">{s.l}</p>
            </div>
          ))}
        </motion.div>

        {/* زر الطلب */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <button
            onClick={onScrollToOrder}
            className="w-full bg-rose-500 text-white font-bold py-3.5 rounded-2xl text-base shadow-lg shadow-rose-200 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
            اطلبي الآن – 360 ج.م
          </button>
          <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-stone-500 font-medium">
            <Truck className="w-4 h-4" strokeWidth={1.5} />
            <span>شحن مجاني لكل مصر</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
