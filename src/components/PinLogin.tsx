import { useState } from "react";
import { motion } from "framer-motion";
import { OliveBranch } from "./OliveBranch";

interface Props {
  expectedPin: string;
  title: string;
  onSuccess: () => void;
}

export function PinLogin({ expectedPin, title, onSuccess }: Props) {
  const [pin, setPin] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);

  const setDigit = (idx: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...pin];
    next[idx] = val;
    setPin(next);
    setError(false);
    if (val && idx < 3) {
      (document.getElementById(`pin-${idx + 1}`) as HTMLInputElement)?.focus();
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

  return (
    <div className="min-h-screen grid place-items-center bg-[var(--ivory)] px-5">
      <div className="text-center max-w-sm w-full">
        <div className="flex justify-center mb-4">
          <OliveBranch className="w-14 h-14 text-terracotta" />
        </div>
        <h1 className="font-heading text-4xl">Le Philipat</h1>
        <p className="text-[var(--muted-foreground)] mt-1 mb-10">{title}</p>

        <motion.div animate={error ? { x: [-10, 10, -10, 10, 0] } : {}} transition={{ duration: 0.4 }} className="flex justify-center gap-3">
          {pin.map((d, i) => (
            <input
              key={i}
              id={`pin-${i}`}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !pin[i] && i > 0) {
                  (document.getElementById(`pin-${i - 1}`) as HTMLInputElement)?.focus();
                }
              }}
              inputMode="numeric"
              maxLength={1}
              autoFocus={i === 0}
              className={`w-16 h-20 text-center text-3xl font-heading bg-white rounded-xl border-2 outline-none transition-colors ${
                error ? "border-red-500" : "border-[var(--border)] focus:border-olive"
              }`}
            />
          ))}
        </motion.div>

        {error && <p className="text-red-500 text-sm mt-4">Code incorrect</p>}
        <p className="text-xs text-[var(--muted-foreground)] mt-10">Accès réservé au personnel</p>
      </div>
    </div>
  );
}
