"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Home, Building2, Trees, Building, Store, Warehouse } from "lucide-react";

const CATEGORIES = [
  { icon: Home, label: "Villas", href: "/recherche?type=villa", count: "1 240" },
  { icon: Building2, label: "Appartements", href: "/recherche?type=appartement", count: "3 480" },
  { icon: Trees, label: "Terrains", href: "/terrains", count: "2 150" },
  { icon: Building, label: "Maisons", href: "/recherche?type=maison", count: "5 620" },
  { icon: Store, label: "Commerces", href: "/recherche?type=commerce", count: "890" },
  { icon: Warehouse, label: "Bureaux", href: "/recherche?type=bureau", count: "620" },
];

export function Categories() {
  return (
    <section className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-slate-200/60 pb-8">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-amber-700/80 mb-3 block">
              Portfolio & Typologies
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 tracking-tight">
              Explorer par catégorie
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-sm">
            Découvrez une sélection rigoureuse de biens adaptés à chaque projet d'investissement.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <Link
                href={cat.href}
                className="group relative flex flex-col justify-between h-48 bg-white p-6 border border-slate-200/80 rounded-xl hover:border-amber-700/40 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between text-slate-700 group-hover:text-amber-800 transition-colors">
                  <div className="p-2.5 rounded-lg bg-slate-100/70 group-hover:bg-amber-50 transition-colors">
                    <cat.icon className="w-5 h-5 stroke-[1.75]" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-amber-700" />
                </div>

                <div>
                  <h3 className="font-medium text-slate-900 group-hover:text-amber-900 transition-colors text-base mb-1">
                    {cat.label}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">
                    {cat.count} opportunités
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}