"use client";

import { motion } from "framer-motion";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PROPERTIES } from "@/lib/data";
import { SlidersHorizontal, Building } from "lucide-react";

export default function LouerPage() {
  const propertiesForRent = PROPERTIES.filter((p) => p.transaction === "location");

  return (
    <div className="min-h-screen bg-slate-50/60">
      
      <section className="relative bg-primary text-white py-20 lg:py-24 overflow-hidden border-b border-primary-700/50">
        
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.12]">
              Trouvez votre cadre de vie idéal.
            </h1>

            <p className="text-white/80 text-base md:text-lg font-light leading-relaxed max-w-2xl">
              Studios de standing, appartements meublés, résidences sécurisées et villas d'exception : découvrez nos mandats vérifiés au Bénin.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200/80">
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-slate-700">
              <span className="font-mono font-bold text-primary">{propertiesForRent.length}</span> {propertiesForRent.length > 1 ? "biens disponibles" : "bien disponible"} à la location
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 px-4 py-2 rounded-xl text-xs font-medium transition-colors shadow-sm">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              <span>Filtres avancés</span>
            </button>
          </div>
        </div>

        {propertiesForRent.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {propertiesForRent.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200/80 p-8">
            <Building className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-slate-900 mb-1">
              Aucun bien disponible à la location pour le moment
            </h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Revenez très bientôt ou créez une alerte pour recevoir nos nouvelles opportunités locatives en temps réel.
            </p>
          </div>
        )}
      </section>

    </div>
  );
}