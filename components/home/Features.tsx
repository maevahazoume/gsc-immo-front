"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Map, Sparkles, HeartHandshake, Smartphone } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Annonces vérifiées",
    description: "Chaque annonce est contrôlée par nos experts avant publication. Fini les arnaques.",
  },
  {
    icon: Map,
    title: "Recherche géolocalisée",
    description: "Carte interactive, recherche par rayon, zone dessinée, points d'intérêt à proximité.",
  },
  {
    icon: Sparkles,
    title: "IA immobilière",
    description: "Assistant intelligent, estimation automatique, détection des doublons et fraudes.",
  },
  {
    icon: Zap,
    title: "Ultra rapide",
    description: "Plateforme optimisée : chargement en moins d'une seconde, expérience fluide.",
  },
  {
    icon: HeartHandshake,
    title: "Paiements locaux",
    description: "MTN Mobile Money, Moov Money, Fedapay, Kkiapay et cartes bancaires.",
  },
  {
    icon: Smartphone,
    title: "Mobile first",
    description: "Application web progressive, parfaitement adaptée à tous les smartphones.",
  },
];

export function Features() {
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
              Garanties & Invariants
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal text-slate-900 tracking-tight mb-4">
              L'excellence au service de vos projets
            </h2>
            <p className="text-slate-500 text-base font-light leading-relaxed">
              GSC IMMO combine rigueur juridique, connaissance du territoire béninois et technologies modernes pour sécuriser vos démarches.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex flex-col justify-between p-8 bg-slate-50/50 rounded-xl border border-slate-200/60 hover:border-amber-700/40 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-lg bg-white border border-slate-200/80 group-hover:border-amber-700/30 group-hover:bg-amber-50/50 transition-colors">
                    <feature.icon className="w-5 h-5 text-slate-700 group-hover:text-amber-800 transition-colors stroke-[1.75]" />
                  </div>
                  <span className="font-mono text-xs text-slate-400 group-hover:text-amber-800/60 transition-colors">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-normal text-slate-900 mb-3 group-hover:text-amber-900 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}