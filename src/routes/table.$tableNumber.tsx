import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, ShoppingCart, CheckCircle2, Trash2, X } from "lucide-react";
import { useMenu } from "@/store/menuStore";
import { useOrders } from "@/store/ordersStore";
import { CATEGORIES } from "@/constants/menu";
import { formatFCFA } from "@/constants/config";
import { OliveBranch } from "@/components/OliveBranch";
import type { CartItem, Order, OrderStatus } from "@/types";

export const Route = createFileRoute("/table/$tableNumber")({
  head: () => ({
    meta: [
      { title: "Commander à table — Le Philipat" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TablePage,
});

const statusLabel: Record<OrderStatus, { label: string; color: string }> = {
  Pending: { label: "En attente", color: "bg-orange-500" },
  Confirmed: { label: "Confirmée", color: "bg-blue-500" },
  Ready: { label: "Prête", color: "bg-green-500" },
  Served: { label: "Servie", color: "bg-gray-400" },
};

function TablePage() {
  const { tableNumber } = Route.useParams();
  const items = useMenu((s) => s.items);
  const addOrder = useOrders((s) => s.addOrder);
  const orders = useOrders((s) => s.orders);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cat, setCat] = useState<string>(CATEGORIES[0]);
  const [showCart, setShowCart] = useState(false);
  const [note, setNote] = useState("");
  const [sentOrderId, setSentOrderId] = useState<string | null>(null);

  const sessionId = useMemo(() => {
    const key = `philipat_session_${tableNumber}`;
    let s = typeof window !== "undefined" ? localStorage.getItem(key) : null;
    if (!s) {
      s = crypto.randomUUID();
      if (typeof window !== "undefined") localStorage.setItem(key, s);
    }
    return s;
  }, [tableNumber]);

  const add = (id: string) => {
    const it = items.find((i) => i.id === id);
    if (!it) return;
    setCart((c) => {
      const ex = c.find((x) => x.item.id === id);
      if (ex) return c.map((x) => x.item.id === id ? { ...x, quantity: x.quantity + 1 } : x);
      return [...c, { item: it, quantity: 1 }];
    });
  };
  const setQty = (id: string, q: number) =>
    setCart((c) => q <= 0 ? c.filter((x) => x.item.id !== id) : c.map((x) => x.item.id === id ? { ...x, quantity: q } : x));
  const remove = (id: string) => setCart((c) => c.filter((x) => x.item.id !== id));
  const total = cart.reduce((s, x) => s + x.item.price * x.quantity, 0);
  const count = cart.reduce((s, x) => s + x.quantity, 0);

  const sentOrder = sentOrderId ? orders.find((o) => o.id === sentOrderId) : null;

  const sendOrder = () => {
    const order: Order = {
      id: crypto.randomUUID(),
      table: tableNumber,
      sessionId,
      items: cart,
      total,
      time: new Date().toISOString(),
      status: "Pending",
      note: note || undefined,
    };
    addOrder(order);
    setSentOrderId(order.id);
    setCart([]);
    setNote("");
    setShowCart(false);
  };

  // Re-render every 5s so guests see live status updates
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 5000);
    return () => clearInterval(id);
  }, []);

  if (sentOrder) {
    const st = statusLabel[sentOrder.status];
    return (
      <div className="min-h-screen bg-[var(--ivory)] grid place-items-center px-5">
        <div className="text-center max-w-md">
          <OliveBranch className="w-14 h-14 text-terracotta mx-auto" />
          <h1 className="font-heading text-5xl mt-4">Merci !</h1>
          <p className="text-[var(--muted-foreground)] mt-3">Votre commande a été envoyée à la réception. Elle sera confirmée dans quelques instants.</p>

          <div className="bg-white rounded-2xl p-6 mt-8 text-left shadow-sm">
            <div className="flex items-center justify-between">
              <p className="font-heading text-xl">Table {tableNumber}</p>
              <div className="inline-flex items-center gap-2 text-sm font-medium">
                <span className={`w-2.5 h-2.5 rounded-full ${st.color} animate-pulse`} />
                {st.label}
              </div>
            </div>
            <div className="mt-4 space-y-1 text-sm">
              {sentOrder.items.map((i) => (
                <div key={i.item.id} className="flex justify-between">
                  <span>{i.item.name} ×{i.quantity}</span>
                  <span>{formatFCFA(i.item.price * i.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between font-semibold mt-3 pt-3 border-t border-[var(--border)]">
              <span>Total</span>
              <span className="text-terracotta">{formatFCFA(sentOrder.total)}</span>
            </div>
          </div>

          <button onClick={() => setSentOrderId(null)} className="mt-6 bg-olive text-white px-6 py-3 rounded-full text-sm">
            Commander à nouveau
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--ivory)] pb-32">
      <header className="bg-olive text-white px-5 py-6 text-center sticky top-0 z-30 shadow-md">
        <OliveBranch className="w-7 h-7 text-terracotta mx-auto" />
        <h1 className="font-heading text-3xl mt-1">Le Philipat</h1>
        <p className="font-accent text-xl text-terracotta">Table {tableNumber}</p>
      </header>

      <div className="sticky top-[124px] z-20 bg-[var(--ivory)] border-b border-[var(--border)] overflow-x-auto">
        <div className="flex gap-1 px-3 py-2 min-w-max">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${cat === c ? "bg-olive text-white" : "hover:bg-[var(--ivory-dark)]"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <main className="px-4 py-5 space-y-3 max-w-2xl mx-auto">
        {items.filter((i) => i.category === cat && i.available).map((it) => (
          <article key={it.id} className="bg-white rounded-2xl p-3 flex gap-3 shadow-sm">
            <img src={it.imageUrl} alt="" className="w-20 h-20 rounded-xl object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="font-heading text-lg leading-tight">{it.name}</h3>
              <p className="text-xs text-[var(--muted-foreground)] line-clamp-2">{it.description}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="font-semibold text-terracotta">{formatFCFA(it.price)}</span>
                <button onClick={() => add(it.id)} className="bg-olive text-white px-4 py-1.5 rounded-full text-sm flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Ajouter
                </button>
              </div>
            </div>
          </article>
        ))}
      </main>

      {count > 0 && (
        <motion.button
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          onClick={() => setShowCart(true)}
          className="fixed bottom-5 inset-x-5 max-w-2xl mx-auto bg-terracotta text-white py-4 rounded-2xl shadow-xl flex items-center justify-between px-5 z-40"
        >
          <span className="flex items-center gap-2 font-medium">
            <ShoppingCart className="w-5 h-5" /> {count} {count > 1 ? "articles" : "article"}
          </span>
          <span className="font-heading text-xl">{formatFCFA(total)}</span>
        </motion.button>
      )}

      <AnimatePresence>
        {showCart && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowCart(false)} className="fixed inset-0 bg-black/50 z-40" />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "tween", duration: 0.3 }} className="fixed inset-x-0 bottom-0 bg-[var(--ivory)] z-50 rounded-t-3xl max-h-[88vh] flex flex-col">
              <div className="px-5 py-4 flex items-center justify-between border-b border-[var(--border)]">
                <h2 className="font-heading text-2xl">Votre commande</h2>
                <button onClick={() => setShowCart(false)} className="p-2 hover:bg-black/5 rounded-full"><X className="w-5 h-5" /></button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                {cart.map((ci) => (
                  <div key={ci.item.id} className="bg-white rounded-xl p-3 flex gap-3">
                    <img src={ci.item.imageUrl} alt="" className="w-14 h-14 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="font-medium leading-tight">{ci.item.name}</p>
                      <p className="text-sm text-terracotta">{formatFCFA(ci.item.price)}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <button onClick={() => setQty(ci.item.id, ci.quantity - 1)} className="w-7 h-7 grid place-items-center border border-[var(--border)] rounded-full"><Minus className="w-3 h-3" /></button>
                        <span className="w-5 text-center text-sm">{ci.quantity}</span>
                        <button onClick={() => setQty(ci.item.id, ci.quantity + 1)} className="w-7 h-7 grid place-items-center border border-[var(--border)] rounded-full"><Plus className="w-3 h-3" /></button>
                        <button onClick={() => remove(ci.item.id)} className="ml-auto p-1.5 text-red-500"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                ))}
                <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Demande spéciale (allergies, cuisson...)" className="w-full px-4 py-2.5 rounded-lg bg-white outline-none focus:ring-2 focus:ring-olive resize-none text-sm" />
              </div>
              <div className="border-t border-[var(--border)] p-5 space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="font-heading text-xl">Total</span>
                  <span className="font-heading text-2xl text-terracotta font-semibold">{formatFCFA(total)}</span>
                </div>
                <button onClick={sendOrder} className="w-full bg-olive text-white py-4 rounded-full font-medium flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> Envoyer la commande
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
