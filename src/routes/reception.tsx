import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ChefHat, Coffee, LogOut } from "lucide-react";
import { PinLogin } from "@/components/PinLogin";
import { useOrders } from "@/store/ordersStore";
import { useSettings } from "@/store/settingsStore";
import { formatFCFA } from "@/constants/config";
import type { OrderStatus } from "@/types";

export const Route = createFileRoute("/reception")({
  head: () => ({
    meta: [
      { title: "Réception — Le Philipat" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ReceptionPage,
});

const STATUS: Record<OrderStatus, { label: string; color: string; bg: string }> = {
  Pending: { label: "En attente", color: "bg-orange-500", bg: "bg-orange-50 border-orange-200" },
  Confirmed: { label: "Confirmée", color: "bg-blue-500", bg: "bg-blue-50 border-blue-200" },
  Ready: { label: "Prête", color: "bg-green-500", bg: "bg-green-50 border-green-200" },
  Served: { label: "Servie", color: "bg-gray-400", bg: "bg-gray-50 border-gray-200" },
};

function playBell() {
  try {
    const Ctx = (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = "sine";
    o.frequency.setValueAtTime(880, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.3);
    g.gain.setValueAtTime(0.2, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    o.start();
    o.stop(ctx.currentTime + 0.6);
  } catch { /* noop */ }
}

function ReceptionPage() {
  const expected = useSettings((s) => s.receptionPin);
  const [authed, setAuthed] = useState(false);
  const orders = useOrders((s) => s.orders);
  const updateStatus = useOrders((s) => s.updateStatus);
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");
  const [tableFilter, setTableFilter] = useState("");
  const seenIds = useRef<Set<string>>(new Set());
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Chime on new orders
  useEffect(() => {
    if (!authed) return;
    if (seenIds.current.size === 0) {
      orders.forEach((o) => seenIds.current.add(o.id));
      return;
    }
    const newOnes = orders.filter((o) => !seenIds.current.has(o.id) && o.status === "Pending");
    if (newOnes.length > 0) {
      playBell();
      newOnes.forEach((o) => seenIds.current.add(o.id));
    }
  }, [orders, authed]);

  const pending = orders.filter((o) => o.status === "Pending").length;

  // Update title with pending count
  useEffect(() => {
    if (!authed) return;
    document.title = pending > 0 ? `(${pending}) Commandes — Réception Le Philipat` : "Réception — Le Philipat";
  }, [pending, authed]);

  const today = useMemo(() => {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    return orders.filter((o) => new Date(o.time) >= d);
  }, [orders]);

  const todayRevenue = today.filter((o) => o.status === "Served").reduce((s, o) => s + o.total, 0);
  const topDish = useMemo<{ name: string; qty: number } | null>(() => {
    const map = new Map<string, number>();
    today.forEach((o) => o.items.forEach((i) => map.set(i.item.name, (map.get(i.item.name) ?? 0) + i.quantity)));
    let best: { name: string; qty: number } | null = null;
    map.forEach((qty, name) => { if (!best || qty > best.qty) best = { name, qty }; });
    return best;
  }, [today]);

  const visible = orders
    .filter((o) => filter === "all" || o.status === filter)
    .filter((o) => !tableFilter || o.table.includes(tableFilter))
    .sort((a, b) => +new Date(b.time) - +new Date(a.time));

  if (!authed) return <PinLogin expectedPin={expected} title="Réception" onSuccess={() => setAuthed(true)} />;

  return (
    <div className="min-h-screen bg-[var(--ivory)]">
      <header className="bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div>
          <h1 className="font-heading text-2xl">Réception · Le Philipat</h1>
          <p className="text-xs text-[var(--muted-foreground)]">{now.toLocaleString("fr-FR")}</p>
        </div>
        <div className="flex items-center gap-3">
          {pending > 0 && (
            <div className="flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              {pending} nouvelle{pending > 1 ? "s" : ""}
            </div>
          )}
          <button onClick={() => setAuthed(false)} className="p-2 hover:bg-black/5 rounded-full" aria-label="Déconnexion"><LogOut className="w-5 h-5" /></button>
        </div>
      </header>

      <div className="grid sm:grid-cols-3 gap-3 p-6">
        <div className="bg-white rounded-2xl p-5">
          <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">Commandes du jour</p>
          <p className="font-heading text-4xl text-olive mt-1">{today.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-5">
          <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">Chiffre d'affaires</p>
          <p className="font-heading text-4xl text-terracotta mt-1">{formatFCFA(todayRevenue)}</p>
        </div>
        <div className="bg-white rounded-2xl p-5">
          <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">Plat le plus commandé</p>
          <p className="font-heading text-xl mt-1 truncate">{topDish ? `${topDish.name} (×${topDish.qty})` : "—"}</p>
        </div>
      </div>

      <div className="px-6 flex flex-wrap items-center gap-2">
        {(["all", "Pending", "Confirmed", "Ready", "Served"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-full text-sm ${filter === f ? "bg-olive text-white" : "bg-white hover:bg-[var(--ivory-dark)]"}`}>
            {f === "all" ? "Toutes" : STATUS[f].label}
          </button>
        ))}
        <input value={tableFilter} onChange={(e) => setTableFilter(e.target.value)} placeholder="N° table" className="ml-auto px-3 py-1.5 rounded-full bg-white text-sm w-32 outline-none" />
      </div>

      <main className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.length === 0 && (
          <p className="col-span-full text-center text-[var(--muted-foreground)] py-20">Aucune commande</p>
        )}
        {visible.map((o) => {
          const st = STATUS[o.status];
          return (
            <motion.div key={o.id} layout className={`rounded-2xl border-2 p-5 ${st.bg}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[var(--muted-foreground)]">Table</p>
                  <p className="font-heading text-4xl">{o.table}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[var(--muted-foreground)]">{new Date(o.time).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</p>
                  <div className="inline-flex items-center gap-1.5 mt-1 text-xs font-medium">
                    <span className={`w-2 h-2 rounded-full ${st.color}`} /> {st.label}
                  </div>
                </div>
              </div>
              <div className="mt-3 space-y-1 text-sm border-t border-black/10 pt-3">
                {o.items.map((i) => (
                  <div key={i.item.id} className="flex justify-between">
                    <span>{i.item.name} ×{i.quantity}</span>
                    <span className="text-[var(--muted-foreground)]">{formatFCFA(i.item.price * i.quantity)}</span>
                  </div>
                ))}
              </div>
              {o.note && (
                <p className="text-xs italic mt-2 px-3 py-2 bg-white/60 rounded-lg">Note : {o.note}</p>
              )}
              <div className="flex justify-between mt-3 pt-3 border-t border-black/10">
                <span className="text-sm">Total</span>
                <span className="font-semibold text-terracotta">{formatFCFA(o.total)}</span>
              </div>
              <div className="flex gap-2 mt-4">
                {o.status === "Pending" && (
                  <button onClick={() => updateStatus(o.id, "Confirmed")} className="flex-1 bg-blue-500 text-white py-2 rounded-full text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-blue-600">
                    <CheckCircle2 className="w-4 h-4" /> Confirmer
                  </button>
                )}
                {o.status === "Confirmed" && (
                  <button onClick={() => updateStatus(o.id, "Ready")} className="flex-1 bg-green-600 text-white py-2 rounded-full text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-green-700">
                    <ChefHat className="w-4 h-4" /> Prête
                  </button>
                )}
                {o.status === "Ready" && (
                  <button onClick={() => updateStatus(o.id, "Served")} className="flex-1 bg-gray-500 text-white py-2 rounded-full text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-gray-600">
                    <Coffee className="w-4 h-4" /> Servie
                  </button>
                )}
                {o.status === "Served" && (
                  <span className="flex-1 text-center text-sm text-[var(--muted-foreground)] py-2">Archivée</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </main>
    </div>
  );
}
