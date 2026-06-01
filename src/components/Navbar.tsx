import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, ShoppingCart, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { OliveBranch } from "./OliveBranch";
import { useCart } from "@/store/cartStore";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/pizzeria", label: "Pizzeria" },
  { to: "/bar", label: "Bar" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const cartCount = useCart((s) => s.count());
  const toggleCart = useCart((s) => s.toggle);

  // Home page has transparent hero
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        transparent
          ? "bg-transparent text-white"
          : "bg-[var(--ivory)]/95 backdrop-blur text-[var(--charcoal)] shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <OliveBranch className="w-8 h-8 text-terracotta transition-transform group-hover:rotate-6" />
          <span className="font-heading text-2xl tracking-wide">Le Philipat</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative text-sm font-medium tracking-wide transition-colors hover:opacity-80 ${
                  active ? "text-terracotta" : ""
                }`}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-terracotta"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => toggleCart()}
            aria-label="Panier"
            className="relative p-2 rounded-full hover:bg-black/5 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-terracotta text-white text-[10px] font-bold rounded-full w-5 h-5 grid place-items-center">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            to="/reserve"
            className="hidden md:inline-flex items-center justify-center bg-olive text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[var(--olive-dark)] transition-colors"
          >
            Réserver une Table
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-full hover:bg-black/5"
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[var(--ivory)] text-[var(--charcoal)] border-t border-[var(--border)] overflow-hidden"
          >
            <nav className="px-5 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`px-3 py-3 rounded-md text-base font-medium ${
                    pathname === l.to ? "bg-[var(--ivory-dark)] text-terracotta" : "hover:bg-[var(--ivory-dark)]"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/reserve"
                className="mt-2 bg-olive text-white text-center py-3 rounded-full font-medium"
              >
                Réserver une Table
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
