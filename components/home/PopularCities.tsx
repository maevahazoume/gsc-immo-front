"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CITIES } from "@/lib/data";

export function PopularCities() {
  return (
    <section className="py-24 bg-slate-50/60 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-slate-200/80 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800/80 mb-3 block">
              Maillage Territorial
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal tracking-tight text-slate-900 mb-4">
              Implantations & Territoires
            </h2>
            <p className="text-slate-500 text-base font-light leading-relaxed">
              Explorez nos opportunités foncières et résidentielles au cœur des pôles économiques majeurs du Bénin.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 auto-rows-[280px]">
          {CITIES.map((city, i) => {
            const isFeatured = i === 0;

            return (
              <motion.div
                key={city.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`${isFeatured ? "md:col-span-2 md:row-span-1" : "col-span-1"}`}
              >
                <Link
                  href={`/recherche?location=${city.slug}`}
                  className="group relative flex flex-col justify-between w-full h-full rounded-xl overflow-hidden border border-slate-200/90 hover:border-amber-700/50 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-500 p-6"
                >
                  <Image
                    src={city.image}
                    alt={city.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent transition-opacity group-hover:from-slate-950/85" />

                  <div className="relative z-10 flex justify-between items-start">
                    <span className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white/40 text-slate-900 font-medium shadow-sm">
                      {city.count} biens
                    </span>
                    
                    <div className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md border border-white/50 flex items-center justify-center text-slate-900 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                      <ArrowUpRight className="w-4 h-4 text-amber-800" />
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-serif text-2xl md:text-3xl text-white font-normal group-hover:text-amber-200 transition-colors">
                      {city.name}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}