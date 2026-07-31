"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Search, MapPin, Home, TrendingUp, ShieldCheck, Award } from "lucide-react";
import Link from "next/link";

const TABS = [
  { id: "acheter", label: "Acheter" },
  { id: "louer", label: "Louer" },
  { id: "terrain", label: "Terrains" },
  { id: "neuf", label: "Immobilier neuf" },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState("acheter");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams({
      transaction: activeTab,
      ...(location && { location }),
      ...(type && { type }),
      ...(budget && { max_price: budget }),
    });
    window.location.href = `/recherche?${params.toString()}`;
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden -mt-20 pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=90')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/60 to-primary/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Trouvez le bien de vos rêves
            <br />
            <span className="gradient-gold">au Bénin</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto mb-12">
            Plus de <strong className="text-gold">15 400 annonces vérifiées</strong> à Cotonou,
            Porto-Novo, Calavi et partout au Bénin. Achat, location, terrains, professionnels.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          {/* Tabs */}
          <div className="flex gap-1 bg-white/10 backdrop-blur-md p-1.5 rounded-t-2xl border-b-0 border border-white/20 max-w-2xl mx-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-white text-primary shadow-md"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-b-2xl rounded-tr-2xl shadow-2xl p-3 flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center gap-3 px-4 py-3 md:border-r border-gray-200">
              <MapPin className="w-5 h-5 text-gold shrink-0" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ville, quartier, GPS..."
                className="w-full outline-none text-primary placeholder:text-gray-400"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 py-3 md:border-r border-gray-200">
              <Home className="w-5 h-5 text-gold shrink-0" />
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full outline-none text-primary bg-transparent cursor-pointer"
              >
                <option value="">Tous les types</option>
                <option value="villa">Villa</option>
                <option value="maison">Maison</option>
                <option value="appartement">Appartement</option>
                <option value="terrain">Terrain</option>
                <option value="bureau">Bureau</option>
                <option value="commerce">Commerce</option>
              </select>
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 py-3">
              <TrendingUp className="w-5 h-5 text-gold shrink-0" />
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Budget max (FCFA)"
                className="w-full outline-none text-primary placeholder:text-gray-400"
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-primary hover:bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg"
            >
              <Search className="w-5 h-5" />
              Rechercher
            </button>
          </div>

          {/* Quick suggestions */}
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
            <span className="text-white/70">Populaires :</span>
            {["Villa Fidjrossè", "Appartement Cadjèhoun", "Terrain Calavi", "Bureau Ganhi"].map(
              (s) => (
                <Link
                  key={s}
                  href={`/recherche?q=${encodeURIComponent(s)}`}
                  className="text-white hover:text-gold underline underline-offset-4 transition-colors"
                >
                  {s}
                </Link>
              )
            )}
          </div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center gap-8"
        >
          {[
            { icon: ShieldCheck, label: "Annonces vérifiées" },
            { icon: Award, label: "Agences certifiées" },
            { icon: TrendingUp, label: "Prix du marché" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-white/90">
              <item.icon className="w-5 h-5 text-gold" />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
