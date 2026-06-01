import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { O as OliveBranch } from "./OliveBranch-BC3lDCqf.mjs";
import { c as create, p as persist } from "../_libs/zustand.mjs";
import { R as RESTAURANT, D as DEFAULT_PINS } from "./config-DHmd1Pho.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
function PinLogin({ expectedPin, title, onSuccess }) {
  const [pin, setPin] = reactExports.useState(["", "", "", ""]);
  const [error, setError] = reactExports.useState(false);
  const setDigit = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...pin];
    next[idx] = val;
    setPin(next);
    setError(false);
    if (val && idx < 3) {
      document.getElementById(`pin-${idx + 1}`)?.focus();
    }
    if (next.every((d) => d) && next.join("").length === 4) {
      if (next.join("") === expectedPin) {
        onSuccess();
      } else {
        setError(true);
        setTimeout(() => setPin(["", "", "", ""]), 600);
      }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen grid place-items-center bg-[var(--ivory)] px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-sm w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(OliveBranch, { className: "w-14 h-14 text-terracotta" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-4xl", children: "Le Philipat" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[var(--muted-foreground)] mt-1 mb-10", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: error ? { x: [-10, 10, -10, 10, 0] } : {}, transition: { duration: 0.4 }, className: "flex justify-center gap-3", children: pin.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: `pin-${i}`,
        value: d,
        onChange: (e) => setDigit(i, e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Backspace" && !pin[i] && i > 0) {
            document.getElementById(`pin-${i - 1}`)?.focus();
          }
        },
        inputMode: "numeric",
        maxLength: 1,
        autoFocus: i === 0,
        className: `w-16 h-20 text-center text-3xl font-heading bg-white rounded-xl border-2 outline-none transition-colors ${error ? "border-red-500" : "border-[var(--border)] focus:border-olive"}`
      },
      i
    )) }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-red-500 text-sm mt-4", children: "Code incorrect" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--muted-foreground)] mt-10", children: "Accès réservé au personnel" })
  ] }) });
}
const useSettings = create()(
  persist(
    (set) => ({
      receptionPin: DEFAULT_PINS.reception,
      adminPin: DEFAULT_PINS.admin,
      info: RESTAURANT,
      setReceptionPin: (p) => set({ receptionPin: p }),
      setAdminPin: (p) => set({ adminPin: p }),
      setInfo: (i) => set((s) => ({ info: { ...s.info, ...i } }))
    }),
    { name: "philipat_settings" }
  )
);
export {
  PinLogin as P,
  useSettings as u
};
