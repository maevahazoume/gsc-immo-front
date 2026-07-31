"use client";

import { motion } from "framer-motion";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PROPERTIES } from "@/lib/data";
import { Trees, SlidersHorizontal, MapPin } from "lucide-react";

export default function TerrainsPage() {
  const terrains = PROPERTIES.filter((p) => p.type === "terrain");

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
              Investissez dans un terrain titré.
            </h1>

            <p className="text-white/80 text-base md:text-lg font-light leading-relaxed max-w-2xl">
              Zones urbaines, périurbaines ou littorales : trouvez des parcelles vérifiées et sécurisées avec attestation de recasement ou Titre Foncier.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200/80">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-slate-700">
              <span className="font-mono font-bold text-primary">{terrains.length}</span> {terrains.length > 1 ? "parcelles disponibles" : "parcelle disponible"} à la vente
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 px-4 py-2 rounded-xl text-xs font-medium transition-colors shadow-sm">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              <span>Filtres avancés</span>
            </button>
          </div>
        </div>

        {terrains.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {terrains.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200/80 p-8">
            <Trees className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-slate-900 mb-1">
              Aucun terrain disponible pour le moment
            </h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Revenez très bientôt ou déposez vos critères de recherche foncière pour être contacté en priorité dès la mise en ligne d'une nouvelle parcelle.
            </p>
          </div>
        )}
      </section>

    </div>
  );
}