import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle, CalendarCheck } from "lucide-react";
import { RESTAURANT, waLink } from "@/constants/config";

export const Route = createFileRoute("/_public/reserve")({
  head: () => ({
    meta: [
      { title: "Réserver une Table — Le Philipat" },
      { name: "description", content: "Réservez votre table au Philipat à Lomé. Service midi et soir, fermé le lundi." },
      { property: "og:title", content: "Réserver — Le Philipat" },
      { property: "og:description", content: "Réservation par WhatsApp." },
    ],
    links: [{ rel: "canonical", href: "/reserve" }],
  }),
  component: ReservePage,
});

const lunchSlots = ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"];
const dinnerSlots = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"];

function ReservePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  const send = () => {
    const msg = [
      `RESERVATION — ${RESTAURANT.name}`,
      "--------------------------------",
      `Nom: ${name}`,
      `Téléphone: ${phone}`,
      `Date: ${date}`,
      `Heure: ${time}`,
      `Couverts: ${guests}`,
      `Demandes spéciales: ${notes || "—"}`,
      "--------------------------------",
    ].join("\n");
    window.open(waLink(msg), "_blank");
    setDone(true);
  };

  return (
    <>
      <section className="relative h-[40vh] min-h-[320px] flex items-center justify-center text-white">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative z-10 text-center px-5">
          <h1 className="font-heading text-6xl md:text-7xl">Réservation</h1>
          <p className="font-accent text-2xl text-terracotta mt-2">Une table vous attend</p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-5 py-14">
        {done ? (
          <div className="bg-white rounded-2xl p-10 shadow-sm text-center">
            <CalendarCheck className="w-14 h-14 text-olive mx-auto" />
            <h2 className="font-heading text-3xl mt-4">Demande envoyée</h2>
            <p className="text-[var(--muted-foreground)] mt-2">Nous vous confirmerons votre réservation sur WhatsApp dans les plus brefs délais.</p>
            <button onClick={() => setDone(false)} className="mt-6 border-2 border-olive text-olive px-6 py-2.5 rounded-full text-sm hover:bg-olive hover:text-white transition-colors">
              Nouvelle réservation
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="font-heading text-3xl">Réservez votre table</h2>
            <p className="text-[var(--muted-foreground)] text-sm mt-1">Service midi {RESTAURANT.hours.lunch} · Dîner {RESTAURANT.hours.dinner}</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-6">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom" className="px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Téléphone" className="px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" />
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" />
              <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive">
                {Array.from({ length: 20 }).map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? "couvert" : "couverts"}</option>
                ))}
                <option value={21}>21+ couverts</option>
              </select>
            </div>
            <div className="mt-5">
              <p className="text-sm font-medium mb-2">Horaire souhaité</p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-[var(--muted-foreground)] mb-1">Déjeuner</p>
                  <div className="flex flex-wrap gap-1.5">
                    {lunchSlots.map((s) => (
                      <button key={s} onClick={() => setTime(s)} className={`px-3 py-1.5 rounded-full text-sm border ${time === s ? "bg-olive text-white border-olive" : "border-[var(--border)] hover:bg-[var(--ivory-dark)]"}`}>{s}</button>
                    ))}
                  </div>
                </div>
                <div className="mt-2">
                  <p className="text-xs text-[var(--muted-foreground)] mb-1">Dîner</p>
                  <div className="flex flex-wrap gap-1.5">
                    {dinnerSlots.map((s) => (
                      <button key={s} onClick={() => setTime(s)} className={`px-3 py-1.5 rounded-full text-sm border ${time === s ? "bg-olive text-white border-olive" : "border-[var(--border)] hover:bg-[var(--ivory-dark)]"}`}>{s}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Demandes spéciales (allergies, occasion, etc.)" className="w-full mt-4 px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive resize-none" />
            <button onClick={send} disabled={!name || !date || !time} className="w-full mt-5 bg-terracotta hover:bg-[var(--terracotta-dark)] text-white py-3.5 rounded-full font-medium flex items-center justify-center gap-2 disabled:opacity-50">
              <MessageCircle className="w-4 h-4" /> Envoyer la demande via WhatsApp
            </button>
          </div>
        )}
      </section>
    </>
  );
}
