"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Plus } from "lucide-react";

const NAV_LINKS = [
  { href: "/acheter", label: "Acheter" },
  { href: "/louer", label: "Louer" },
  { href: "/terrains", label: "Terrains" },
  { href: "/carte", label: "Carte" },
  { href: "/agences", label: "Agences" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-xl overflow-hidden shadow-md group-hover:scale-105 transition-transform bg-white">
                <Image
                  src="/logo.png"
                  alt="GSC IMMO BENIN"
                  fill
                  sizes="44px"
                  className="object-contain p-0.5"
                  priority
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className={`font-display font-bold text-lg ${scrolled ? "text-primary" : "text-white"}`}>
                  GSC <span className="text-gold">IMMO</span>
                </span>
                <span className={`text-[10px] tracking-widest ${scrolled ? "text-gray-500" : "text-white/70"}`}>
                  BÉNIN
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium hover:text-gold transition-colors ${
                    scrolled ? "text-primary" : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/connexion"
                className={`text-sm font-medium hover:text-gold transition-colors ${
                  scrolled ? "text-primary" : "text-white"
                }`}
              >
                Connexion
              </Link>
              <Link
                href="/deposer-annonce"
                className="flex items-center gap-2 bg-gold hover:bg-gold-500 text-primary px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:shadow-lg hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                Déposer une annonce
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden ${scrolled ? "text-primary" : "text-white"}`}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white shadow-xl overflow-hidden"
            >
              <div className="px-4 py-6 space-y-3">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-primary font-medium hover:text-gold"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t space-y-3">
                  <Link
                    href="/connexion"
                    className="block py-2 text-primary font-medium"
                  >
                    Connexion
                  </Link>
                  <Link
                    href="/deposer-annonce"
                    className="block bg-gold text-primary px-5 py-3 rounded-full text-center font-semibold"
                  >
                    <Plus className="w-4 h-4 inline mr-2" />
                    Déposer une annonce
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
      <div className="h-20" />
    </>
  );
}
