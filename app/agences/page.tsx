"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  MapPin,
  Building2,
  Mail,
  Phone,
  ArrowUpRight,
  BadgeCheck,
} from "lucide-react";
import { AGENCIES } from "@/lib/data";
import { fetchAgencies } from "@/lib/api";

export default function AgencesPage() {
  const [agencies, setAgencies] = useState<any[]>(AGENCIES);

  useEffect(() => {
    let active = true;
    (async () => {
      const result = await fetchAgencies();
      const apiItems =
        result?.data?.data || result?.data || result?.agencies || [];
      if (active && Array.isArray(apiItems) && apiItems.length > 0)
        setAgencies(apiItems);
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/60">
      
      <section className="relative bg-primary text-white py-20 lg:py-24 overflow-hidden border-b border-primary-700/50">
        
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-gold/10 border border-gold/25 text-gold text-xs font-mono uppercase tracking-widest mb-6">
              <BadgeCheck className="w-3.5 h-3.5 text-gold" />
              <span>Réseau Professionnel</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.12]">
              Nos agences <span className="font-serif italic font-normal text-gold">partenaires</span>.
            </h1>

            <p className="text-white/80 text-base md:text-lg font-light leading-relaxed max-w-2xl">
              Un réseau de professionnels de l'immobilier certifiés et vérifiés à travers tout le Bénin pour vous accompagner dans vos projets.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-slate-200/80">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Building2 className="w-4 h-4 text-gold" />
            <span>
              <span className="font-mono font-bold text-primary">{agencies.length}</span> {agencies.length > 1 ? "agences référencées" : "agence référencée"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agencies.map((agency, i) => {
            const isVerified = agency.verified || agency.is_verified;
            const city = agency.city?.name || agency.city || "Bénin";
            const propertiesCount =
              agency.properties_count || agency.properties || 0;

            return (
              <motion.div
                key={agency.id || i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  href={`/agences/${agency.slug || agency.id}`}
                  className="group flex flex-col justify-between h-full bg-white rounded-2xl border border-slate-200/80 p-6 hover:border-gold/40 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-start gap-4 mb-5">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-slate-200/80 bg-slate-50 shrink-0 p-1">
                        <Image
                          src={agency.logo || "/logo-small.png"}
                          alt={agency.name}
                          fill
                          sizes="56px"
                          className="object-contain p-1"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-1">
                          <h2 className="font-display font-bold text-primary text-base truncate group-hover:text-gold transition-colors">
                            {agency.name}
                          </h2>
                          {isVerified && (
                            <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                          )}
                        </div>

                        <div className="flex items-center gap-1 text-xs text-slate-500 font-light">
                          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span className="truncate">{city}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-slate-600 mb-6 pt-4 border-t border-slate-100">
                      {agency.phone && (
                        <div className="flex items-center gap-2 font-mono">
                          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{agency.phone}</span>
                        </div>
                      )}
                      {agency.email && (
                        <div className="flex items-center gap-2 break-all font-mono">
                          <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{agency.email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-500 font-mono">
                      <Building2 className="w-3.5 h-3.5 text-gold" />
                      <span className="font-bold text-primary">
                        {propertiesCount}
                      </span>
                      <span>{propertiesCount > 1 ? "biens" : "bien"}</span>
                    </div>

                    <div className="inline-flex items-center gap-1 font-semibold text-primary group-hover:text-gold transition-colors">
                      <span>Voir la vitrine</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

    </div>
  );
}