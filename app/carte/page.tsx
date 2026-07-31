"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Heart, ShieldCheck, Map, Bed, Maximize2 } from "lucide-react";
import { PROPERTIES } from "@/lib/data";
import { formatPrice, formatSurface } from "@/lib/utils";

export default function CartePage() {
  const [selected, setSelected] = useState<string | null>(null);

  // Bounds Bénin
  const bbox = "1.5,6.1,3.0,7.5";

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col md:flex-row overflow-hidden bg-slate-100">
      
      <aside className="md:w-[45%] lg:w-[40%] xl:w-[35%] overflow-y-auto bg-white border-r border-slate-200/80 flex flex-col z-10 shadow-lg md:shadow-none">
        
        <div className="sticky top-0 bg-white/95 backdrop-blur-md z-20 px-6 py-4 border-b border-slate-200/80">
          <div className="flex items-center gap-2 mb-1">
            <Map className="w-4 h-4 text-gold" />
            <h1 className="font-display text-xl font-bold text-primary tracking-tight">
              Recherche sur la carte
            </h1>
          </div>
          <p className="text-xs font-mono text-slate-500">
            <span className="font-bold text-primary">{PROPERTIES.length}</span> biens répertoriés au Bénin
          </p>
        </div>

        <div className="p-4 space-y-3.5 flex-1">
          {PROPERTIES.map((p) => {
            const isHovered = selected === p.id;
            return (
              <div
                key={p.id}
                onMouseEnter={() => setSelected(p.id)}
                onMouseLeave={() => setSelected(null)}
                className={`group bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isHovered
                    ? "border-gold shadow-md ring-1 ring-gold/30"
                    : "border-slate-200/80 hover:border-slate-300 shadow-sm"
                }`}
              >
                <Link href={`/biens/${p.slug}`} className="flex gap-4 p-3">
                  
                  <div className="relative w-28 h-28 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <Image
                      src={p.images[0]}
                      alt={p.title}
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {p.isVerified && (
                      <div className="absolute top-1.5 left-1.5 bg-primary/90 backdrop-blur-md text-white text-[9px] font-mono px-1.5 py-0.5 rounded-md flex items-center gap-1 border border-white/10">
                        <ShieldCheck className="w-3 h-3 text-gold" />
                        <span>VERIFIÉ</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h2 className="font-display font-bold text-primary line-clamp-1 text-sm group-hover:text-gold transition-colors">
                          {p.title}
                        </h2>
                        <button
                          onClick={(e) => e.preventDefault()}
                          className="w-7 h-7 shrink-0 rounded-lg bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-500 border border-slate-200/60 flex items-center justify-center transition-colors"
                          aria-label="Ajouter aux favoris"
                        >
                          <Heart className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1 text-xs text-slate-500 mb-2">
                        <MapPin className="w-3 h-3 text-gold shrink-0" />
                        <span className="truncate">{p.neighborhood}, {p.city}</span>
                      </div>
                    </div>

                    <div>
                      <div className="font-bold text-gold text-base tracking-tight mb-1">
                        {formatPrice(p.price)}
                        {p.transaction === "location" && (
                          <span className="text-xs text-slate-500 font-normal font-sans">/mois</span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                        {p.bedrooms > 0 && (
                          <span className="flex items-center gap-1">
                            <Bed className="w-3 h-3 text-slate-400" />
                            {p.bedrooms} ch.
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Maximize2 className="w-3 h-3 text-slate-400" />
                          {formatSurface(p.surface)}
                        </span>
                      </div>
                    </div>

                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </aside>

      <div className="flex-1 relative bg-slate-200 h-full">
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          title="Carte des biens immobiliers au Bénin"
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`}
          className="w-full h-full grayscale-[15%] contrast-[105%]"
        />

        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md shadow-lg rounded-xl border border-slate-200/80 px-4 py-3 max-w-xs pointer-events-none">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-0.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Carte interactive du Bénin</span>
          </div>
          <p className="text-xs text-slate-500 font-light">
            Survolez ou cliquez sur un bien dans la liste pour cibler sa localisation.
          </p>
        </div>
      </div>

    </div>
  );
}