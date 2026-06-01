import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react";
import { RESTAURANT } from "@/constants/config";
import { OliveBranch } from "./OliveBranch";

export function Footer() {
  return (
    <footer className="bg-[var(--charcoal)] text-[var(--ivory)] mt-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <OliveBranch className="w-8 h-8 text-terracotta" />
            <span className="font-heading text-2xl">Le Philipat</span>
          </div>
          <p className="font-accent text-xl text-terracotta">European Garden Dining</p>
          <p className="text-sm mt-3 opacity-70">
            Restaurant Gastronomique · Bar · Pizzeria au feu de bois
          </p>
        </div>

        <div>
          <h4 className="font-heading text-lg mb-4 text-terracotta">Navigation</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-terracotta transition-colors">Accueil</Link></li>
            <li><Link to="/menu" className="hover:text-terracotta transition-colors">Menu</Link></li>
            <li><Link to="/pizzeria" className="hover:text-terracotta transition-colors">Pizzeria</Link></li>
            <li><Link to="/bar" className="hover:text-terracotta transition-colors">Bar</Link></li>
            <li><Link to="/gallery" className="hover:text-terracotta transition-colors">Galerie</Link></li>
            <li><Link to="/reserve" className="hover:text-terracotta transition-colors">Réserver</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg mb-4 text-terracotta">Horaires</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2"><Clock className="w-4 h-4 mt-0.5 shrink-0" /> Déjeuner {RESTAURANT.hours.lunch}</li>
            <li className="flex items-start gap-2"><Clock className="w-4 h-4 mt-0.5 shrink-0" /> Dîner {RESTAURANT.hours.dinner}</li>
            <li className="opacity-70">{RESTAURANT.hours.closed}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg mb-4 text-terracotta">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" /><span>{RESTAURANT.address}</span></li>
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0" /><a href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`} className="hover:text-terracotta">{RESTAURANT.phone}</a></li>
          </ul>
          <div className="flex gap-3 mt-5">
            <a href={RESTAURANT.social.instagram} aria-label="Instagram" className="p-2 border border-white/20 rounded-full hover:bg-terracotta hover:border-terracotta transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={RESTAURANT.social.facebook} aria-label="Facebook" className="p-2 border border-white/20 rounded-full hover:bg-terracotta hover:border-terracotta transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 text-xs opacity-60 text-center">
          Copyright © {new Date().getFullYear()} Le Philipat Lomé. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
