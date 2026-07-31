"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Check, Upload, MapPin, Home, ImageIcon, Sparkles, ArrowRight, ArrowLeft } from "lucide-react";

const STEPS = [
  { id: 1, label: "Type de bien", icon: Home },
  { id: 2, label: "Localisation", icon: MapPin },
  { id: 3, label: "Détails", icon: Sparkles },
  { id: 4, label: "Photos", icon: ImageIcon },
  { id: 5, label: "Publication", icon: Check },
];

export default function DeposerAnnoncePage() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <div className="min-h-screen bg-gray-soft py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary mb-3">
            Déposer une annonce
          </h1>
          <p className="text-gray-600">
            En 5 étapes, publiez votre annonce et touchez des milliers d&apos;acheteurs.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-2">
            {STEPS.map((step, i) => (
              <div key={step.id} className="flex-1 flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    step.id <= currentStep
                      ? "bg-primary text-white"
                      : "bg-white text-gray-400 border-2"
                  }`}
                >
                  {step.id < currentStep ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 rounded transition-all ${
                      step.id < currentStep ? "bg-primary" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-600">
            {STEPS.map((step) => (
              <span
                key={step.id}
                className={`${step.id <= currentStep ? "text-primary font-semibold" : ""}`}
                style={{ width: `${100 / STEPS.length}%`, textAlign: "center" }}
              >
                {step.label}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 1 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary mb-6">
                    Quel type de bien souhaitez-vous publier ?
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {["Villa", "Maison", "Appartement", "Terrain", "Bureau", "Commerce"].map((t) => (
                      <button
                        key={t}
                        className="p-6 border-2 rounded-2xl hover:border-gold hover:bg-gold/5 transition-all"
                      >
                        <Home className="w-8 h-8 text-gold mx-auto mb-2" />
                        <p className="font-semibold text-primary">{t}</p>
                      </button>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-4">
                    <button className="flex-1 py-3 border-2 rounded-xl hover:bg-gray-soft font-semibold">
                      Vente
                    </button>
                    <button className="flex-1 py-3 border-2 rounded-xl hover:bg-gray-soft font-semibold">
                      Location
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary mb-6">
                    Où se situe votre bien ?
                  </h2>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Ville (Cotonou, Porto-Novo...)"
                      className="w-full border-2 rounded-xl px-4 py-3 outline-none focus:border-gold"
                    />
                    <input
                      type="text"
                      placeholder="Quartier"
                      className="w-full border-2 rounded-xl px-4 py-3 outline-none focus:border-gold"
                    />
                    <input
                      type="text"
                      placeholder="Adresse complète"
                      className="w-full border-2 rounded-xl px-4 py-3 outline-none focus:border-gold"
                    />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary mb-6">
                    Décrivez votre bien
                  </h2>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Titre de l'annonce"
                      className="w-full border-2 rounded-xl px-4 py-3 outline-none focus:border-gold"
                    />
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <input
                        type="number"
                        placeholder="Prix (FCFA)"
                        className="border-2 rounded-xl px-4 py-3 outline-none focus:border-gold"
                      />
                      <input
                        type="number"
                        placeholder="Surface (m²)"
                        className="border-2 rounded-xl px-4 py-3 outline-none focus:border-gold"
                      />
                      <input
                        type="number"
                        placeholder="Chambres"
                        className="border-2 rounded-xl px-4 py-3 outline-none focus:border-gold"
                      />
                    </div>
                    <textarea
                      rows={5}
                      placeholder="Description détaillée..."
                      className="w-full border-2 rounded-xl px-4 py-3 outline-none focus:border-gold resize-none"
                    />
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary mb-6">
                    Ajoutez des photos
                  </h2>
                  <div className="border-2 border-dashed rounded-2xl p-16 text-center hover:border-gold transition-all cursor-pointer">
                    <Upload className="w-16 h-16 text-gold mx-auto mb-4" />
                    <p className="font-semibold text-primary mb-1">
                      Glissez-déposez vos photos ici
                    </p>
                    <p className="text-sm text-gray-500">
                      ou cliquez pour parcourir (max 20 photos, 10 Mo/photo)
                    </p>
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="text-center py-10">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-primary mb-3">
                    Publication en cours...
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Votre annonce sera vérifiée puis publiée sous 24h.
                  </p>
                  <button className="bg-gold hover:bg-gold-500 text-primary px-8 py-3 rounded-xl font-semibold">
                    Voir mes annonces
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          {currentStep < 5 && (
            <div className="flex justify-between mt-10 pt-6 border-t">
              <button
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-soft"
              >
                <ArrowLeft className="w-5 h-5" />
                Retour
              </button>
              <button
                onClick={() => setCurrentStep(Math.min(5, currentStep + 1))}
                className="flex items-center gap-2 bg-primary hover:bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold"
              >
                {currentStep === 4 ? "Publier" : "Suivant"}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
