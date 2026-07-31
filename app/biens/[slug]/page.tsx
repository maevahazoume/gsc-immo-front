"use client";

import { use, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Bed, Bath, Maximize2, Calendar, ShieldCheck, Heart, Share2, Printer, Phone, MessageCircle, Mail, Star, Check } from "lucide-react";
import { PROPERTIES } from "@/lib/data";
import { formatPrice, formatSurface } from "@/lib/utils";
import { fetchProperty } from "@/lib/api";
import { notFound } from "next/navigation";

export default function PropertyDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const fallback = PROPERTIES.find((p) => p.slug === slug);
  const [property, setProperty] = useState<any | null>(fallback || null);
  const [activeImage, setActiveImage] = useState(0);
  const [showContact, setShowContact] = useState(false);
  const [loanDuration, setLoanDuration] = useState(20);
  const [loanRate, setLoanRate] = useState(6);
  const [downPayment, setDownPayment] = useState(20);

  useEffect(() => {
    let active = true;
    (async () => {
      const result = await fetchProperty(slug);
      const apiProperty = result?.data || result?.property || null;
      if (active && apiProperty) setProperty(apiProperty);
    })();
    return () => {
      active = false;
    };
  }, [slug]);

  if (!property) notFound();

  const images = property.images || property.media?.map((m: any) => m.url) || ["/images/property-placeholder.jpg"];
  const features = property.features || property.amenities || [];
  const transaction = property.transaction || property.transaction_type || "vente";
  const price = Number(property.price || 0);
  const surface = Number(property.surface || property.area || 0);
  const bedrooms = Number(property.bedrooms || 0);
  const bathrooms = Number(property.bathrooms || 0);
  const lat = Number(property.lat || property.latitude || 6.37);
  const lng = Number(property.lng || property.longitude || 2.43);
  const city = property.city?.name || property.city || "Cotonou";
  const neighborhood = property.neighborhood?.name || property.neighborhood || "Centre-ville";

  const monthly = useMemo(() => {
    const loanAmount = price * (1 - downPayment / 100);
    const monthlyRate = loanRate / 100 / 12;
    const totalMonths = loanDuration * 12;
    return monthlyRate === 0 ? loanAmount / totalMonths : (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalMonths));
  }, [price, downPayment, loanDuration, loanRate]);

  return (
    <div className="min-h-screen bg-gray-soft">
      <section className="bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[500px] rounded-2xl overflow-hidden">
            <div className="col-span-2 row-span-2 relative">
              <Image src={images[activeImage] || images[0]} alt={property.title} fill priority className="object-cover" />
            </div>
            {images.slice(1, 5).map((img: string, i: number) => (
              <div key={i} onClick={() => setActiveImage(i + 1)} className="relative cursor-pointer overflow-hidden group">
                <Image src={img} alt={`${property.title} ${i + 2}`} fill className="object-cover group-hover:scale-110 transition-transform" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {(property.isPremium || property.is_premium) && <span className="bg-gold text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><Star className="w-3 h-3 fill-current" /> Premium</span>}
                    {(property.isVerified || property.is_verified) && <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Vérifié</span>}
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase">{transaction === "vente" ? "À vendre" : "À louer"}</span>
                  </div>
                  <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">{property.title}</h1>
                  <div className="flex items-center gap-1 text-gray-500"><MapPin className="w-4 h-4 text-gold" /><span>{property.address || neighborhood}, {neighborhood}, {city}</span></div>
                </div>
                <div className="text-right">
                  <p className="font-display text-3xl md:text-4xl font-bold text-gold">{formatPrice(price)}</p>
                  {transaction === "location" && <p className="text-sm text-gray-500">par mois</p>}
                  <p className="text-xs text-gray-500 mt-1">Réf: {property.reference || property.id}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-gray-100">
                <div className="text-center"><Maximize2 className="w-6 h-6 text-gold mx-auto mb-2" /><p className="text-2xl font-bold text-primary">{formatSurface(surface)}</p><p className="text-xs text-gray-500">Surface</p></div>
                {bedrooms > 0 && <div className="text-center"><Bed className="w-6 h-6 text-gold mx-auto mb-2" /><p className="text-2xl font-bold text-primary">{bedrooms}</p><p className="text-xs text-gray-500">Chambres</p></div>}
                {bathrooms > 0 && <div className="text-center"><Bath className="w-6 h-6 text-gold mx-auto mb-2" /><p className="text-2xl font-bold text-primary">{bathrooms}</p><p className="text-xs text-gray-500">Salles de bain</p></div>}
                <div className="text-center"><Calendar className="w-6 h-6 text-gold mx-auto mb-2" /><p className="text-2xl font-bold text-primary">2026</p><p className="text-xs text-gray-500">Année</p></div>
              </div>

              <div className="flex flex-wrap gap-2 mt-6">
                <button className="flex items-center gap-2 bg-gray-soft hover:bg-gold hover:text-primary px-4 py-2 rounded-full text-sm font-semibold transition-all"><Heart className="w-4 h-4" />Favoris</button>
                <button className="flex items-center gap-2 bg-gray-soft hover:bg-gold hover:text-primary px-4 py-2 rounded-full text-sm font-semibold transition-all"><Share2 className="w-4 h-4" />Partager</button>
                <button className="flex items-center gap-2 bg-gray-soft hover:bg-gold hover:text-primary px-4 py-2 rounded-full text-sm font-semibold transition-all"><Printer className="w-4 h-4" />Imprimer</button>
              </div>
            </motion.div>

            <div className="bg-white p-8 rounded-2xl shadow-sm"><h2 className="font-display text-2xl font-bold text-primary mb-4">Description</h2><p className="text-gray-600 leading-relaxed whitespace-pre-line">{property.description}</p></div>
            <div className="bg-white p-8 rounded-2xl shadow-sm"><h2 className="font-display text-2xl font-bold text-primary mb-6">Caractéristiques</h2><div className="grid grid-cols-2 md:grid-cols-3 gap-3">{features.map((feature: string) => <div key={feature} className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center shrink-0"><Check className="w-4 h-4 text-gold" /></div><span className="text-sm text-gray-700">{feature}</span></div>)}</div></div>
            <div className="bg-white p-8 rounded-2xl shadow-sm"><h2 className="font-display text-2xl font-bold text-primary mb-6">Localisation</h2><div className="aspect-video rounded-xl overflow-hidden"><iframe width="100%" height="100%" frameBorder="0" src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01},${lat - 0.01},${lng + 0.01},${lat + 0.01}&layer=mapnik&marker=${lat},${lng}`} /></div><p className="text-sm text-gray-500 mt-3">📍 {neighborhood}, {city}</p></div>
            {transaction === "vente" && <div className="bg-white p-8 rounded-2xl shadow-sm"><h2 className="font-display text-2xl font-bold text-primary mb-6">Calculateur de mensualité</h2><div className="grid md:grid-cols-2 gap-6"><div><label className="block text-sm font-medium mb-2">Apport ({downPayment}%)</label><input type="range" min="0" max="50" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} className="w-full accent-gold" /><label className="block text-sm font-medium mb-2 mt-4">Durée ({loanDuration} ans)</label><input type="range" min="5" max="30" value={loanDuration} onChange={(e) => setLoanDuration(Number(e.target.value))} className="w-full accent-gold" /><label className="block text-sm font-medium mb-2 mt-4">Taux ({loanRate}%)</label><input type="range" min="1" max="15" step="0.5" value={loanRate} onChange={(e) => setLoanRate(Number(e.target.value))} className="w-full accent-gold" /></div><div className="bg-gradient-to-br from-primary to-primary-700 rounded-xl p-6 text-white flex flex-col justify-center"><p className="text-sm text-white/70 mb-1">Mensualité estimée</p><p className="font-display text-4xl font-bold text-gold mb-2">{formatPrice(monthly)}</p><p className="text-sm text-white/70">Simulation indicative hors assurance.</p></div></div></div>}
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm sticky top-28">
              <h3 className="font-display text-xl font-bold text-primary mb-4">Contacter le vendeur</h3>
              <div className="space-y-3">
                <button className="w-full bg-primary hover:bg-primary-600 text-white px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"><Phone className="w-4 h-4" />+229 01 54 67 15 03</button>
                <button className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"><MessageCircle className="w-4 h-4" />WhatsApp</button>
                <button onClick={() => setShowContact(!showContact)} className="w-full bg-gray-soft hover:bg-gold hover:text-primary text-primary px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"><Mail className="w-4 h-4" />Email</button>
              </div>
              {showContact && <div className="mt-4 space-y-3"><input type="text" placeholder="Votre nom" className="w-full border rounded-lg px-3 py-2" /><input type="email" placeholder="Votre email" className="w-full border rounded-lg px-3 py-2" /><textarea placeholder="Votre message" rows={4} className="w-full border rounded-lg px-3 py-2" /><button className="w-full bg-gold hover:bg-gold/90 text-primary px-4 py-3 rounded-xl font-bold">Envoyer le message</button></div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
