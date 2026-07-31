"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PROPERTIES } from "@/lib/data";
import { fetchProperties } from "@/lib/api";
import { SlidersHorizontal, MapPin, Search, X } from "lucide-react";

export default function RecherchePage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [transaction, setTransaction] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minBedrooms, setMinBedrooms] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("recent");
  const [properties, setProperties] = useState<any[]>(PROPERTIES);

  useEffect(() => {
    let active = true;
    (async () => {
      const result = await fetchProperties({
        q: query || undefined,
        type: type || undefined,
        transaction: transaction || undefined,
        min_price: minPrice || undefined,
        max_price: maxPrice || undefined,
        bedrooms: minBedrooms || undefined,
        sort: sortBy || undefined,
      });

      const apiItems = result?.data?.data || result?.data || result?.properties || [];
      if (active && Array.isArray(apiItems) && apiItems.length > 0) {
        setProperties(apiItems);
      } else if (active) {
        setProperties(PROPERTIES);
      }
    })();
    return () => {
      active = false;
    };
  }, [query, type, transaction, minPrice, maxPrice, minBedrooms, sortBy]);

  const filtered = useMemo(() => {
    let result = [...properties];
    if (query) {
      const q = query.toLowerCase();
      result = result.filter((p: any) =>
        [p.title, p.city, p.neighborhood, p.address].filter(Boolean).some((v: string) => v.toLowerCase().includes(q))
      );
    }
    if (type) result = result.filter((p: any) => (p.type || p.property_type) === type);
    if (transaction) result = result.filter((p: any) => (p.transaction || p.transaction_type) === transaction);
    if (minPrice) result = result.filter((p: any) => Number(p.price) >= Number(minPrice));
    if (maxPrice) result = result.filter((p: any) => Number(p.price) <= Number(maxPrice));
    if (minBedrooms) result = result.filter((p: any) => Number(p.bedrooms || 0) >= Number(minBedrooms));
    return result;
  }, [properties, query, type, transaction, minPrice, maxPrice, minBedrooms]);

  return (
    <div className="min-h-screen bg-gray-soft">
      <section className="bg-white shadow-sm sticky top-20 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 flex items-center gap-3 bg-gray-soft rounded-xl px-4 py-3">
              <Search className="w-5 h-5 text-gold" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ville, quartier, type de bien..." className="w-full bg-transparent outline-none text-primary" />
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-600">
              <SlidersHorizontal className="w-5 h-5" /> Filtres
            </button>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-gray-soft border-none rounded-xl px-4 py-3 text-primary font-medium outline-none cursor-pointer">
              <option value="recent">Plus récents</option>
              <option value="price_asc">Prix croissant</option>
              <option value="price_desc">Prix décroissant</option>
              <option value="surface_desc">Plus grand</option>
            </select>
          </div>
        </div>
      </section>

      {showFilters && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="bg-white border-b overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              <select value={type} onChange={(e) => setType(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
                <option value="">Tous types</option><option value="villa">Villa</option><option value="maison">Maison</option><option value="appartement">Appartement</option><option value="terrain">Terrain</option><option value="bureau">Bureau</option><option value="commerce">Commerce</option>
              </select>
              <select value={transaction} onChange={(e) => setTransaction(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
                <option value="">Vente & location</option><option value="vente">Vente</option><option value="location">Location</option>
              </select>
              <input type="number" placeholder="Prix min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="number" placeholder="Prix max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
              <select value={minBedrooms} onChange={(e) => setMinBedrooms(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
                <option value="">Chambres</option><option value="1">1+ chambres</option><option value="2">2+ chambres</option><option value="3">3+ chambres</option><option value="4">4+ chambres</option>
              </select>
              <button onClick={() => { setType(""); setTransaction(""); setMinPrice(""); setMaxPrice(""); setMinBedrooms(""); setQuery(""); }} className="flex items-center justify-center gap-1 text-red-500 hover:text-red-600 text-sm font-semibold">
                <X className="w-4 h-4" /> Réinitialiser
              </button>
            </div>
          </div>
        </motion.div>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-primary">{filtered.length} bien{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}</h1>
          <p className="text-gray-500 mt-1 flex items-center gap-1 text-sm"><MapPin className="w-4 h-4 text-gold" />Bénin</p>
        </div>
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center"><Search className="w-10 h-10 text-gray-400 mx-auto mb-4" /><h3 className="font-display text-xl font-bold text-primary mb-2">Aucun bien trouvé</h3><p className="text-gray-500">Essayez de modifier vos critères.</p></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property: any, i) => <PropertyCard key={property.id || property.slug || i} property={property} index={i} />)}
          </div>
        )}
      </section>
    </div>
  );
}
