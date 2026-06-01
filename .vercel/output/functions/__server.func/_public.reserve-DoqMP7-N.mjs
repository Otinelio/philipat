import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { R as RESTAURANT, w as waLink } from "./_ssr/config-DHmd1Pho.mjs";
import { o as CalendarCheck, j as MessageCircle } from "./_libs/lucide-react.mjs";
const lunchSlots = ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"];
const dinnerSlots = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"];
function ReservePage() {
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [date, setDate] = reactExports.useState("");
  const [time, setTime] = reactExports.useState("");
  const [guests, setGuests] = reactExports.useState(2);
  const [notes, setNotes] = reactExports.useState("");
  const [done, setDone] = reactExports.useState(false);
  const send = () => {
    const msg = [`RESERVATION — ${RESTAURANT.name}`, "--------------------------------", `Nom: ${name}`, `Téléphone: ${phone}`, `Date: ${date}`, `Heure: ${time}`, `Couverts: ${guests}`, `Demandes spéciales: ${notes || "—"}`, "--------------------------------"].join("\n");
    window.open(waLink(msg), "_blank");
    setDone(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[40vh] min-h-[320px] flex items-center justify-center text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80", alt: "", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/55" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-6xl md:text-7xl", children: "Réservation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta mt-2", children: "Une table vous attend" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-2xl mx-auto px-5 py-14", children: done ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-10 shadow-sm text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-14 h-14 text-olive mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-3xl mt-4", children: "Demande envoyée" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[var(--muted-foreground)] mt-2", children: "Nous vous confirmerons votre réservation sur WhatsApp dans les plus brefs délais." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setDone(false), className: "mt-6 border-2 border-olive text-olive px-6 py-2.5 rounded-full text-sm hover:bg-olive hover:text-white transition-colors", children: "Nouvelle réservation" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-8 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-3xl", children: "Réservez votre table" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[var(--muted-foreground)] text-sm mt-1", children: [
        "Service midi ",
        RESTAURANT.hours.lunch,
        " · Dîner ",
        RESTAURANT.hours.dinner
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3 mt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Nom", className: "px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "Téléphone", className: "px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: date, onChange: (e) => setDate(e.target.value), className: "px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: guests, onChange: (e) => setGuests(Number(e.target.value)), className: "px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive", children: [
          Array.from({
            length: 20
          }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: i + 1, children: [
            i + 1,
            " ",
            i === 0 ? "couvert" : "couverts"
          ] }, i + 1)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 21, children: "21+ couverts" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium mb-2", children: "Horaire souhaité" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--muted-foreground)] mb-1", children: "Déjeuner" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: lunchSlots.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTime(s), className: `px-3 py-1.5 rounded-full text-sm border ${time === s ? "bg-olive text-white border-olive" : "border-[var(--border)] hover:bg-[var(--ivory-dark)]"}`, children: s }, s)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--muted-foreground)] mb-1", children: "Dîner" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: dinnerSlots.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTime(s), className: `px-3 py-1.5 rounded-full text-sm border ${time === s ? "bg-olive text-white border-olive" : "border-[var(--border)] hover:bg-[var(--ivory-dark)]"}`, children: s }, s)) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: notes, onChange: (e) => setNotes(e.target.value), rows: 3, placeholder: "Demandes spéciales (allergies, occasion, etc.)", className: "w-full mt-4 px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive resize-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: send, disabled: !name || !date || !time, className: "w-full mt-5 bg-terracotta hover:bg-[var(--terracotta-dark)] text-white py-3.5 rounded-full font-medium flex items-center justify-center gap-2 disabled:opacity-50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
        " Envoyer la demande via WhatsApp"
      ] })
    ] }) })
  ] });
}
export {
  ReservePage as component
};
