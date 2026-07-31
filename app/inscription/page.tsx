"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Lock, User, Phone, Home } from "lucide-react";
import { useState } from "react";

export default function InscriptionPage() {
  const [role, setRole] = useState("particulier");

  return (
    <div className="min-h-[calc(100vh-80px)] flex">
      <div className="hidden lg:block lg:w-1/2 relative">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/60" />
        <div className="relative h-full flex flex-col justify-between p-12 text-white">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-11 h-11 bg-gold rounded-xl flex items-center justify-center">
              <Home className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-bold text-xl">GSC IMMO</span>
          </Link>
          <div>
            <h2 className="font-display text-4xl font-bold mb-4">
              Rejoignez la <span className="text-gold">communauté</span>
            </h2>
            <p className="text-white/80">
              48 000+ utilisateurs actifs, 520+ agences vérifiées. Créez votre
              compte gratuitement en 2 minutes.
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-primary mb-2">
              Créer un compte
            </h1>
            <p className="text-gray-500">
              Déjà inscrit ?{" "}
              <Link href="/connexion" className="text-gold font-semibold">
                Se connecter
              </Link>
            </p>
          </div>

          {/* Role selection */}
          <div className="grid grid-cols-3 gap-2 mb-6 bg-gray-soft p-1.5 rounded-xl">
            {["particulier", "agent", "agence"].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`py-2 rounded-lg text-sm font-semibold capitalize transition-all ${
                  role === r ? "bg-white text-primary shadow" : "text-gray-500"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Prénom"
                  className="w-full pl-12 pr-4 py-3 border rounded-xl outline-none focus:border-gold"
                />
              </div>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Nom"
                  className="w-full pl-12 pr-4 py-3 border rounded-xl outline-none focus:border-gold"
                />
              </div>
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                placeholder="Email"
                className="w-full pl-12 pr-4 py-3 border rounded-xl outline-none focus:border-gold"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                placeholder="+229 XX XX XX XX"
                className="w-full pl-12 pr-4 py-3 border rounded-xl outline-none focus:border-gold"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="Mot de passe"
                className="w-full pl-12 pr-4 py-3 border rounded-xl outline-none focus:border-gold"
              />
            </div>

            <label className="flex items-start gap-2 text-sm text-gray-600">
              <input type="checkbox" className="mt-1 accent-gold" />
              <span>
                J&apos;accepte les{" "}
                <Link href="#" className="text-gold">CGU</Link> et la{" "}
                <Link href="#" className="text-gold">politique de confidentialité</Link>
              </span>
            </label>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-600 text-white py-3 rounded-xl font-semibold transition-all hover:scale-[1.02]"
            >
              Créer mon compte
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
