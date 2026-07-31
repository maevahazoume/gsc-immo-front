"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PROPERTIES } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Pencil, Trash2, ShieldCheck, Search, Eye, Users, Building2 } from "lucide-react";

export default function AdminPage() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(PROPERTIES);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q)
    );
  }, [query, items]);

  const removeItem = (id: string) => setItems((prev) => prev.filter((p) => p.id !== id));

  return (
    <div className="min-h-screen bg-gray-soft p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary mb-3">
            Administration <span className="text-gold">GSC IMMO</span>
          </h1>
          <p className="text-gray-600">
            Gestion des utilisateurs, annonces, modération et supervision globale de la plateforme.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Annonces", value: items.length, icon: Building2 },
            { label: "Utilisateurs", value: 2480, icon: Users },
            { label: "Vues", value: 185420, icon: Eye },
            { label: "Vérifiées", value: items.filter((x) => x.isVerified).length, icon: ShieldCheck },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="font-display text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-primary">Gestion des annonces</h2>
              <p className="text-sm text-gray-500">Modifier, supprimer, vérifier ou archiver les annonces utilisateurs.</p>
            </div>
            <div className="flex items-center gap-3 bg-gray-soft rounded-xl px-4 py-3 w-full md:w-80">
              <Search className="w-4 h-4 text-gold" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher une annonce..." className="w-full bg-transparent outline-none text-sm" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-soft text-left text-gray-500 uppercase tracking-wider text-xs">
                <tr>
                  <th className="p-4">Annonce</th>
                  <th className="p-4">Ville</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Prix</th>
                  <th className="p-4">Statut</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((property) => (
                  <motion.tr key={property.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-t hover:bg-gray-50">
                    <td className="p-4 font-semibold text-primary">{property.title}</td>
                    <td className="p-4">{property.city}</td>
                    <td className="p-4 capitalize">{property.type}</td>
                    <td className="p-4 text-gold font-bold">{formatPrice(property.price)}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${property.isVerified ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {property.isVerified ? "Vérifiée" : "À revoir"}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => removeItem(property.id)} className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100">
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="w-9 h-9 rounded-lg bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-100">
                          <ShieldCheck className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
