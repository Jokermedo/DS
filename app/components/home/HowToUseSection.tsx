'use client';

import { motion } from 'framer-motion';
import { Droplets, Hand, Smile } from 'lucide-react';

const steps = [
  { icon: <Droplets className="w-5 h-5 text-stone-600" strokeWidth={1.5} />, title: 'نظفي وجهك', description: 'اغسلي وجهك وجففيه بلطف' },
  { icon: <Hand className="w-5 h-5 text-stone-600" strokeWidth={1.5} />, title: 'ضعي السيروم', description: '2-3 قطرات على الوجه والرقبة' },
  { icon: <Smile className="w-5 h-5 text-stone-600" strokeWidth={1.5} />, title: 'استمتعي', description: 'دلكي بلطف حتى الامتصاص الكامل' },
];

export function HowToUseSection() {
  return (
    <section className="py-6" id="how-to-use">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <p className="text-xs font-bold text-stone-400 tracking-widest uppercase mb-1">طريقة الاستخدام</p>
          <h2 className="text-2xl font-black text-stone-900 tracking-tight">
            ٣ خطوات بسيطة
          </h2>
        </motion.div>

        <div className="space-y-2">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-2xl flex items-center gap-4 px-5 py-4 shadow-sm border border-stone-100 relative overflow-hidden"
            >
              <div className="absolute left-0 -top-4 text-7xl font-black text-stone-50 opacity-50 select-none pointer-events-none">
                0{i + 1}
              </div>
              <div className="w-10 h-10 bg-stone-50 rounded-full flex items-center justify-center border border-stone-100 shrink-0 z-10">
                {step.icon}
              </div>
              <div className="flex-1 z-10 relative">
                <p className="font-bold text-stone-900 text-sm">{step.title}</p>
                <p className="text-stone-500 text-xs mt-0.5">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
