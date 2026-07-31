"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Home, Heart, MessageCircle, Eye, Plus, Settings, LogOut, TrendingUp, Building2, BarChart3 } from "lucide-react";
import { PROPERTIES } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

const MENU = [
  { icon: BarChart3, label: "Tableau de bord", href: "/tableau-de-bord", active: true },
  { icon: Home, label: "Mes annonces", href: "#" },
  { icon: Heart, label: "Favoris", href: "#" },
  { icon: MessageCircle, label: "Messages", href: "#" },
  { icon: Building2, label: "Agenda", href: "#" },
  { icon: Settings, label: "Paramètres", href: "#" },
];

const STATS = [
  { icon: Home, label: "Annonces", value: "8", change: "+2", color: "bg-blue-50 text-blue-600" },
  { icon: Eye, label: "Vues (30j)", value: "3 247", change: "+18%", color: "bg-green-50 text-green-600" },
  { icon: Heart, label: "Favoris", value: "142", change: "+5", color: "bg-red-50 text-red-600" },
  { icon: MessageCircle, label: "Messages", value: "23", change: "+7", color: "bg-purple-50 text-purple-600" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-soft flex">
      {/* Sidebar */}
      <aside className="hidden md:block w-64 bg-white border-r min-h-[calc(100vh-80px)] sticky top-20">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8 pb-6 border-b">
            <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-primary font-bold">
              F
            </div>
            <div>
              <p className="font-semibold text-primary">Fréjus S.</p>
              <p className="text-xs text-gray-500">Particulier</p>
            </div>
          </div>
          <nav className="space-y-1">
            {MENU.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  item.active
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:bg-gray-soft"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50">
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">Déconnexion</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 md:p-10">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-primary mb-1">
              Bienvenue, Fréjus 👋
            </h1>
            <p className="text-gray-500">
              Voici un aperçu de votre activité récente.
            </p>
          </div>
          <Link
            href="/deposer-annonce"
            className="flex items-center gap-2 bg-gold hover:bg-gold-500 text-primary px-6 py-3 rounded-xl font-semibold self-start"
          >
            <Plus className="w-5 h-5" />
            Nouvelle annonce
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white p-6 rounded-2xl shadow-sm"
            >
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-4`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <p className="font-display text-2xl font-bold text-primary">
                {stat.value}
              </p>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-gray-500">{stat.label}</p>
                <span className="text-xs text-green-600 font-semibold flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" />
                  {stat.change}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent listings */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-primary">
              Mes annonces récentes
            </h2>
            <Link href="#" className="text-sm text-gold font-semibold">
              Voir tout →
            </Link>
          </div>
          <div className="divide-y">
            {PROPERTIES.slice(0, 4).map((p) => (
              <div key={p.id} className="p-4 hover:bg-gray-soft transition-colors flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                  <Image src={p.images[0]} alt={p.title} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-primary line-clamp-1">{p.title}</p>
                  <p className="text-xs text-gray-500">{p.neighborhood}, {p.city}</p>
                  <p className="text-gold font-bold text-sm mt-1">{formatPrice(p.price)}</p>
                </div>
                <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
                  <div className="text-center">
                    <p className="font-bold text-primary">{Math.floor(Math.random() * 500)}</p>
                    <p className="text-xs">Vues</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-primary">{Math.floor(Math.random() * 30)}</p>
                    <p className="text-xs">Messages</p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                    Actif
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
