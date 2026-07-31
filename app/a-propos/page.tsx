"use client";

import { motion } from "framer-motion";
import { Award, Users, Building2, Globe } from "lucide-react";

const VALUES = [
  { icon: Award, title: "Excellence", desc: "Une exigence de qualité sur chaque annonce, chaque interaction." },
  { icon: Users, title: "Communauté", desc: "48 000+ utilisateurs qui nous font confiance chaque jour." },
  { icon: Building2, title: "Transparence", desc: "Vérification KYC stricte, aucune fraude tolérée." },
  { icon: Globe, title: "Ambition", desc: "Devenir la référence immobilière de toute l'Afrique de l'Ouest." },
];

export default function AProposPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary to-primary-700 text-white py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block bg-gold/20 border border-gold/40 text-gold px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
              Notre histoire
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Réinventer l&apos;immobilier <span className="text-gold">au Bénin</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              GSC IMMO BENIN est né d&apos;une conviction : le marché immobilier béninois mérite
              une plateforme moderne, transparente et de niveau international. Depuis 2026,
              nous connectons propriétaires, acheteurs, locataires et professionnels dans un
              écosystème sécurisé et innovant.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
              Nos <span className="text-gold">valeurs</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 bg-gray-soft rounded-2xl hover:bg-white hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-gold rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold text-primary mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-gray-600">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
