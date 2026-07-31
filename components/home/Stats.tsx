"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/data";

export function Stats() {
  return (
    <section className="py-20 bg-slate-100/50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800/80 mb-3 block">
            Rigueur & Impact
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-slate-900 tracking-tight">
            L'exigence immobilière en chiffres
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-slate-200">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-center text-center px-4 md:px-6"
            >
              <div className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-slate-900 mb-2 tracking-tight">
                {stat.value}
              </div>

              <div className="w-6 h-[1.5px] bg-amber-700/60 my-2.5" />

              <p className="text-xs font-medium uppercase tracking-widest text-slate-500 font-mono">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}