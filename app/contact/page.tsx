"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Building2 } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-gray-soft">
      <section className="bg-gradient-to-br from-primary to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              Contactez GSC IMMO BENIN
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Une question, une demande commerciale, un besoin technique ou une collaboration ?
              Notre équipe est à votre écoute.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-10 bg-white rounded-3xl shadow-lg overflow-hidden">
          <div className="bg-primary text-white p-10">
            <h2 className="font-display text-2xl font-bold mb-8">Nos coordonnées</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-white/60 mb-1">Entreprise</p>
                  <p>GSC Innov Tech / GSC IMMO BENIN</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-white/60 mb-1">Adresse</p>
                  <p>Cotonou, Bénin</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-white/60 mb-1">Téléphone</p>
                  <a href="tel:+2290154671503" className="hover:text-gold transition-colors">
                    +229 01 54 67 15 03
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-white/60 mb-1">Emails</p>
                  <div className="space-y-1">
                    <a href="mailto:info@gsc-innov-tech.fr" className="block hover:text-gold transition-colors break-all">
                      info@gsc-innov-tech.fr
                    </a>
                    <a href="mailto:commercialgsc@gsc-innov-tech.fr" className="block hover:text-gold transition-colors break-all">
                      commercialgsc@gsc-innov-tech.fr
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-10">
            {sent ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-display text-2xl font-bold text-primary mb-2">
                  Message envoyé !
                </h3>
                <p className="text-gray-600">
                  Nous vous répondrons dans les plus brefs délais sur l&apos;adresse renseignée.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <h2 className="font-display text-2xl font-bold text-primary mb-6">
                  Envoyez-nous un message
                </h2>
                <input type="text" placeholder="Votre nom" required className="w-full border rounded-xl px-4 py-3 outline-none focus:border-gold" />
                <input type="email" placeholder="Votre email" required className="w-full border rounded-xl px-4 py-3 outline-none focus:border-gold" />
                <input type="tel" placeholder="Votre téléphone" className="w-full border rounded-xl px-4 py-3 outline-none focus:border-gold" />
                <input type="text" placeholder="Objet" className="w-full border rounded-xl px-4 py-3 outline-none focus:border-gold" />
                <textarea rows={5} placeholder="Votre message..." required className="w-full border rounded-xl px-4 py-3 outline-none focus:border-gold resize-none" />
                <button type="submit" className="w-full bg-primary hover:bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02]">
                  <Send className="w-5 h-5" />
                  Envoyer
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
