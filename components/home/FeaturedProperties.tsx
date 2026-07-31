"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PROPERTIES } from "@/lib/data";

export function FeaturedProperties() {
  const featured = PROPERTIES.filter((p) => p.isPremium).slice(0, 6);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-slate-100 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800/80 mb-3 block">
              Sélection Exclusive
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal text-slate-900 tracking-tight mb-4">
              Biens d'exception & résidences privées
            </h2>
            <p className="text-slate-500 text-base font-light leading-relaxed">
              Une collection rigoureusement sélectionnée d'architectures remarquables et d'emplacements privilégiés, expertisés par nos équipes.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:block pb-1"
          >
            <Link
              href="/acheter"
              className="inline-flex items-center gap-3 text-sm font-medium text-slate-900 hover:text-amber-800 transition-colors group"
            >
              <span className="border-b border-slate-900/30 group-hover:border-amber-800 transition-colors pb-0.5">
                Consulter tout le catalogue
              </span>
              <div className="p-2 rounded-full border border-slate-200 group-hover:border-amber-800/40 group-hover:bg-amber-50/50 transition-all">
                <ArrowUpRight className="w-4 h-4 text-slate-700 group-hover:text-amber-800 transition-colors" />
              </div>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link
            href="/acheter"
            className="inline-flex items-center justify-center gap-2 w-full bg-slate-900 text-white px-6 py-4 rounded-xl text-sm font-medium transition-bg hover:bg-slate-800"
          >
            Consulter tout le catalogue
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}