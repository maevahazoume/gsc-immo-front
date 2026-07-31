"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AGENCIES } from "@/lib/data";

export function Agencies() {
  return (
    <section className="py-24 bg-slate-50/50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-slate-200/80 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800/80 mb-3 block">
              Écosystème Certifié
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal text-slate-900 tracking-tight mb-4">
              Agences & Cabinets partenaires
            </h2>
            <p className="text-slate-500 text-base font-light leading-relaxed">
              Un réseau de plus de 520 professionnels agréés et audités par nos soins pour accompagner vos transactions en toute sécurité.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:block pb-1"
          >
            <Link
              href="/agences"
              className="inline-flex items-center gap-3 text-sm font-medium text-slate-900 hover:text-amber-800 transition-colors group"
            >
              <span className="border-b border-slate-900/30 group-hover:border-amber-800 transition-colors pb-0.5">
                Accéder au répertoire officiel
              </span>
              <div className="p-2 rounded-full border border-slate-200 group-hover:border-amber-800/40 group-hover:bg-amber-50/50 transition-all">
                <ArrowUpRight className="w-4 h-4 text-slate-700 group-hover:text-amber-800 transition-colors" />
              </div>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {AGENCIES.map((agency, i) => (
            <motion.div
              key={agency.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <Link
                href={`/agences/${agency.id}`}
                className="group relative flex flex-col justify-between h-56 bg-white p-5 rounded-xl border border-slate-200/80 hover:border-amber-700/40 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="relative w-12 h-12 rounded-lg border border-slate-100 bg-slate-50/50 overflow-hidden flex items-center justify-center p-1.5 group-hover:border-amber-200 transition-colors">
                      <Image
                        src={agency.logo}
                        alt={agency.name}
                        fill
                        sizes="48px"
                        className="object-contain p-1 filter grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                    </div>

                    {agency.verified && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
                        <CheckCircle2 className="w-3 h-3 text-amber-700" />
                        Agréé
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-base font-normal text-slate-900 group-hover:text-amber-900 transition-colors line-clamp-2 leading-snug">
                    {agency.name}
                  </h3>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[11px]">
                    {agency.properties} mandats
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-amber-800 transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/agences"
            className="inline-flex items-center justify-center gap-2 w-full bg-slate-900 text-white px-6 py-3.5 rounded-xl text-sm font-medium"
          >
            Accéder au répertoire officiel
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}