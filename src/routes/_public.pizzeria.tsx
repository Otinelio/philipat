import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { useState } from "react";
import { MenuItemCard } from "@/components/MenuItemCard";
import { useMenu } from "@/store/menuStore";
import { useCart } from "@/store/cartStore";

export const Route = createFileRoute("/_public/pizzeria")({
  head: () => ({
    meta: [
      { title: "Pizzeria au Feu de Bois — Le Philipat" },
      { name: "description", content: "Pizzas authentiques cuites au feu de bois à Lomé. Pâte maison 24h, ingrédients sélectionnés, cuisson 90 secondes." },
      { property: "og:title", content: "Pizzeria au Feu de Bois — Le Philipat" },
      { property: "og:description", content: "La vraie pizzeria napolitaine de Lomé." },
    ],
    links: [{ rel: "canonical", href: "/pizzeria" }],
  }),
  component: PizzeriaPage,
});

const subCategories = ["Toutes", "Classiques", "Signature", "Végétariennes", "Calzones"] as const;

function PizzeriaPage() {
  const items = useMenu((s) => s.items.filter((i) => i.category === "Pizzas"));
  const addToCart = useCart((s) => s.add);
  const [filter, setFilter] = useState<(typeof subCategories)[number]>("Toutes");

  const filtered = items.filter((p) => {
    if (filter === "Toutes") return true;
    if (filter === "Signature") return p.badges?.includes("Signature du Chef");
    if (filter === "Végétariennes") return p.badges?.includes("Végétarien");
    if (filter === "Calzones") return /calzone/i.test(p.name);
    return !p.badges?.includes("Signature du Chef") && !/calzone/i.test(p.name);
  });

  return (
    <>
      <section className="relative h-[85vh] min-h-[600px] flex items-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-3xl px-5 lg:px-12">
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }} className="inline-block">
            <Flame className="w-14 h-14 text-terracotta" />
          </motion.div>
          <h1 className="font-heading text-5xl md:text-7xl mt-4">La Vraie Pizzeria<br />au Feu de Bois</h1>
          <p className="font-accent text-3xl text-terracotta mt-3">Authentique · Artisanale</p>
          <p className="mt-5 text-lg opacity-90 max-w-xl">Pâte fraîche, cuisson traditionnelle au four à bois, saveurs authentiques. Une expérience napolitaine au cœur de Lomé.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="aspect-square rounded-2xl overflow-hidden">
          <img src="https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&w=1000&q=80" alt="Four à bois" className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="font-accent text-2xl text-terracotta">Notre Four</p>
          <h2 className="font-heading text-4xl md:text-5xl mt-1">Tradition napolitaine</h2>
          <p className="text-[var(--muted-foreground)] mt-5 leading-relaxed">Notre four à bois atteint 450°C, permettant une cuisson rapide et croustillante qui préserve toutes les saveurs des ingrédients.</p>
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { n: "24h", l: "Pâte maison" },
              { n: "90s", l: "Cuisson" },
              { n: "100%", l: "Sélectionnés" },
            ].map((s) => (
              <div key={s.l} className="text-center bg-[var(--ivory-dark)] rounded-xl p-4">
                <div className="font-heading text-3xl text-olive">{s.n}</div>
                <div className="text-xs uppercase tracking-wider text-[var(--muted-foreground)] mt-1">{s.l}</div>
              </div>
            ))}
          </div>
          <p className="font-accent text-3xl text-terracotta mt-8">+200 pizzas cuites chaque semaine</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-10">
            <p className="font-accent text-2xl text-terracotta">Notre carte</p>
            <h2 className="font-heading text-4xl md:text-5xl">Nos pizzas</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {subCategories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-5 py-2 rounded-full text-sm transition-colors ${
                  filter === c ? "bg-terracotta text-white" : "bg-[var(--ivory)] hover:bg-[var(--ivory-dark)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <MenuItemCard key={p.id} item={p} onAdd={addToCart} addLabel="Commander" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
