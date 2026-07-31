import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white">
                <Image src="/logo.png" alt="GSC IMMO BENIN" fill sizes="48px" className="object-contain p-0.5" />
              </div>
              <div>
                <span className="font-display font-bold text-xl">
                  GSC <span className="text-gold">IMMO</span>
                </span>
                <p className="text-xs tracking-widest text-white/60">BÉNIN</p>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-md">
              La plateforme immobilière premium du Bénin. Publiez, achetez, louez et gérez
              vos biens avec une expérience moderne, rapide et sécurisée.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-primary flex items-center justify-center transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-5 text-gold">Découvrir</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link href="/acheter" className="hover:text-gold">Acheter</Link></li>
              <li><Link href="/louer" className="hover:text-gold">Louer</Link></li>
              <li><Link href="/terrains" className="hover:text-gold">Terrains</Link></li>
              <li><Link href="/carte" className="hover:text-gold">Carte interactive</Link></li>
              <li><Link href="/agences" className="hover:text-gold">Agences</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-5 text-gold">Entreprise</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link href="/a-propos" className="hover:text-gold">À propos</Link></li>
              <li><Link href="/blog" className="hover:text-gold">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-gold">FAQ</Link></li>
              <li><Link href="/tarifs" className="hover:text-gold">Tarifs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-5 text-gold">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                Cotonou, Bénin
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:+2290154671503" className="hover:text-gold transition-colors">+229 01 54 67 15 03</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <a href="mailto:info@gsc-innov-tech.fr" className="block hover:text-gold transition-colors break-all">info@gsc-innov-tech.fr</a>
                  <a href="mailto:commercialgsc@gsc-innov-tech.fr" className="block hover:text-gold transition-colors break-all">commercialgsc@gsc-innov-tech.fr</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/60">
          <p>© 2026 GSC IMMO BENIN. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-gold">Mentions légales</Link>
            <Link href="/cgu" className="hover:text-gold">CGU</Link>
            <Link href="/confidentialite" className="hover:text-gold">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
