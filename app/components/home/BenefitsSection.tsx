'use client';

import { motion } from 'framer-motion';
import { Feather, Leaf, BadgeCheck, Truck, Handshake, ShieldCheck } from 'lucide-react';

const benefits = [
  { icon: <Feather className="w-6 h-6 text-stone-700" strokeWidth={1} />, title: 'نضارة طبيعية', description: 'إشراق فوري ونعومة فائقة من أول استخدام.' },
  { icon: <Leaf className="w-6 h-6 text-stone-700" strokeWidth={1} />, title: 'مكونات نقية', description: 'طبيعي 100%، بدون كيماويات أو بارابين.' },
  { icon: <BadgeCheck className="w-6 h-6 text-stone-700" strokeWidth={1} />, title: 'نتائج ملموسة', description: '93% من العميلات لاحظن فرقاً خلال أسبوعين.' },
];

const trust = [
  { icon: <Truck className="w-5 h-5 text-stone-400" strokeWidth={1.5} />, label: 'شحن مجاني' },
  { icon: <Handshake className="w-5 h-5 text-stone-400" strokeWidth={1.5} />, label: 'دفع عند الاستلام' },
  { icon: <ShieldCheck className="w-5 h-5 text-stone-400" strokeWidth={1.5} />, label: 'ضمان 14 يوم' },
];

export function BenefitsSection() {
  return (
    <section className="py-6" id="benefits">
      <div className="max-w-2xl mx-auto px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs font-bold text-stone-400 tracking-widest mb-4 uppercase"
        >
          لماذا سندرين؟
        </motion.p>

        <div className="space-y-2">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileTap={{ scale: 0.98 }}
              className="bg-transparent flex items-start gap-4 px-2 py-4 border-b border-stone-100 last:border-0"
            >
              <div className="mt-1">
                {b.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-stone-800 text-base">{b.title}</p>
                <p className="text-stone-500 text-sm mt-1">{b.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* شريط الثقة */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-3 bg-white rounded-2xl px-3 py-2.5 shadow-sm flex items-center justify-around border border-stone-100"
        >
          {trust.map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div>{item.icon}</div>
              <span className="text-[10px] text-stone-500 font-medium text-center leading-tight max-w-[56px]">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
