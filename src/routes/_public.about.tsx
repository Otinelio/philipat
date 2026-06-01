import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Award, Sparkles, Users } from "lucide-react";

export const Route = createFileRoute("/_public/about")({
  head: () => ({
    meta: [
      { title: "Notre Histoire — Le Philipat" },
      { name: "description", content: "L'histoire du Philipat: un coin d'Europe au cœur de Lomé. Notre philosophie, nos valeurs, notre équipe." },
      { property: "og:title", content: "Notre Histoire — Le Philipat" },
      { property: "og:description", content: "Découvrez la philosophie et l'histoire du Philipat." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  { Icon: Heart, label: "Convivialité", text: "Recevoir comme à la maison, chaleureusement." },
  { Icon: Award, label: "Qualité", text: "Produits frais, ingrédients sélectionnés avec soin." },
  { Icon: Sparkles, label: "Authenticité", text: "Recettes traditionnelles, sans compromis." },
  { Icon: Users, label: "Partage", text: "La table comme lieu de rencontre et de plaisir." },
];

const timeline = [
  { year: "Les débuts", text: "Un rêve : importer la chaleur des terrasses européennes au cœur de Lomé." },
  { year: "L'ouverture", text: "Le Philipat ouvre ses portes face au Lycée Français, à Nyékonakpoè." },
  { year: "Le four à bois", text: "Installation de notre four napolitain — un tournant gastronomique." },
  { year: "Aujourd'hui", text: "Une référence pour familles, expatriés et amateurs de cuisine européenne." },
];

function AboutPage() {
  return (
    <>
      <section className="relative h-[60vh] min-h-[450px] flex items-center text-white">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative z-10 max-w-3xl px-5 lg:px-12">
          <p className="font-accent text-3xl text-terracotta">Depuis nos débuts</p>
          <h1 className="font-heading text-6xl md:text-7xl mt-2">Notre Histoire</h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 py-20">
        <div className="relative pl-8 border-l-2 border-terracotta/30 space-y-12">
          {timeline.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[2.4rem] top-1 w-5 h-5 rounded-full bg-terracotta border-4 border-[var(--ivory)]" />
              <p className="font-accent text-2xl text-terracotta">{t.year}</p>
              <p className="font-heading text-2xl mt-1">{t.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <p className="font-accent text-2xl text-terracotta">Nos valeurs</p>
            <h2 className="font-heading text-4xl md:text-5xl">Ce qui nous guide</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ Icon, label, text }) => (
              <div key={label} className="bg-[var(--ivory)] rounded-2xl p-7 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-terracotta/10 grid place-items-center text-terracotta">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading text-2xl mt-4">{label}</h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-2">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="text-center mb-10">
          <p className="font-accent text-2xl text-terracotta">Notre espace</p>
          <h2 className="font-heading text-4xl md:text-5xl">Une atmosphère unique</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {["photo-1559339352-11d035aa65de", "photo-1414235077428-338989a2e8c0", "photo-1555396273-367ea4eb4db5", "photo-1470337458703-46ad1756a187"].map((p, i) => (
            <div key={p} className={`overflow-hidden rounded-xl ${i % 2 ? "aspect-[3/4] mt-6" : "aspect-square"}`}>
              <img src={`https://images.unsplash.com/${p}?auto=format&fit=crop&w=800&q=80`} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
