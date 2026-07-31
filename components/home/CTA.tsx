"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Plus, ArrowUpRight, ShieldCheck, Zap } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-primary border border-primary-700/50 shadow-2xl"
        >
          <div
            className="absolute inset-0 opacity-25 mix-blend-luminosity scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&fit=crop')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary-900/80" />

          <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold/15 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative p-8 md:p-16 lg:p-20 grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-8">

              <h2 className="font-display text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.15]">
                Vous avez un bien à vendre ou à louer ?
              </h2>

              <p className="text-white/80 text-base md:text-lg font-light leading-relaxed max-w-xl">
                Publiez votre annonce en quelques minutes et touchez des milliers d'acheteurs et locataires vérifiés à travers tout le Bénin.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  href="/deposer-annonce"
                  className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-500 text-primary px-7 py-4 rounded-xl font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-gold/20 hover:-translate-y-0.5 group"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>Déposer mon annonce</span>
                </Link>

                <Link
                  href="/a-propos"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-white/30 px-7 py-4 rounded-xl font-medium text-sm transition-all duration-200 backdrop-blur-sm group"
                >
                  <span>En savoir plus</span>
                  <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-4 border-t border-white/10 text-xs text-white/60">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold" />
                  Profils acheteurs certifiés
                </span>
                <span className="hidden sm:inline text-white/20">•</span>
                <span className="hidden sm:inline">Annonce modérée sous 24h</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "< 5 min", label: "Pour publier votre annonce" },
                  { value: "48h", label: "Délai moyen d'un 1er contact" },
                  { value: "97%", label: "Taux de satisfaction client" },
                  { value: "0 FCFA", label: "Publication simple 100% gratuite" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                    className="bg-white/[0.07] backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-gold/40 hover:bg-white/[0.1] transition-all duration-300"
                  >
                    <div className="font-display text-2xl md:text-3xl font-bold text-gold mb-1 tracking-tight">
                      {item.value}
                    </div>
                    <p className="text-white/70 text-xs leading-snug font-light">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}