import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { RESTAURANT, waLink } from "@/constants/config";

export const Route = createFileRoute("/_public/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Réservation — Le Philipat" },
      { name: "description", content: "Contactez Le Philipat ou réservez votre table. Nyékonakpoè, en face du Lycée Français de Lomé." },
      { property: "og:title", content: "Contact — Le Philipat" },
      { property: "og:description", content: "Nous trouver et réserver." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendMessage = () => {
    const msg = [`Message — ${RESTAURANT.name}`, "--------------------------------", `Nom: ${name}`, `Email: ${email}`, "", message].join("\n");
    window.open(waLink(msg), "_blank");
  };

  return (
    <>
      <section className="relative h-[45vh] min-h-[340px] flex items-center justify-center text-white">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative z-10 text-center px-5">
          <h1 className="font-heading text-6xl md:text-7xl">Trouvez-Nous</h1>
          <p className="font-accent text-2xl text-terracotta mt-2">Nyékonakpoè, Lomé</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-3 gap-5">
        {[
          { Icon: MapPin, label: "Adresse", value: RESTAURANT.address },
          { Icon: Phone, label: "Téléphone", value: RESTAURANT.phone },
          { Icon: Clock, label: "Horaires", value: `Déjeuner ${RESTAURANT.hours.lunch} · Dîner ${RESTAURANT.hours.dinner} · ${RESTAURANT.hours.closed}` },
        ].map((c) => (
          <div key={c.label} className="bg-white rounded-2xl p-7 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-terracotta/10 grid place-items-center text-terracotta">
              <c.Icon className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-2xl mt-4">{c.label}</h3>
            <p className="text-[var(--muted-foreground)] mt-2 text-sm">{c.value}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-14">
        <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="Localisation Le Philipat"
            src="https://www.google.com/maps?q=Lyc%C3%A9e+Fran%C3%A7ais+de+Lom%C3%A9,+Ny%C3%A9konakpo%C3%A8,+Lom%C3%A9,+Togo&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 pb-20">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="font-heading text-3xl">Nous écrire</h2>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">Une question, un événement, une suggestion ?</p>
          <div className="mt-6 space-y-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre nom" className="w-full px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" />
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="Votre message" className="w-full px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive resize-none" />
            <button onClick={sendMessage} disabled={!name || !message} className="w-full bg-olive hover:bg-[var(--olive-dark)] text-white py-3.5 rounded-full font-medium flex items-center justify-center gap-2 disabled:opacity-50">
              <MessageCircle className="w-4 h-4" /> Envoyer via WhatsApp
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
