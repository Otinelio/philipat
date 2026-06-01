import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");

  useEffect(() => {
    const holdTimer = setTimeout(() => setPhase("hold"), 600);
    const exitTimer = setTimeout(() => setPhase("exit"), 2400);
    const doneTimer = setTimeout(onComplete, 3200);
    return () => {
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exit" ? null : null}
      <motion.div
        key="splash"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === "exit" ? 0 : 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, oklch(0.27 0.005 0) 0%, oklch(0.22 0.01 140) 50%, oklch(0.2 0.008 50) 100%)",
          overflow: "hidden",
          pointerEvents: phase === "exit" ? "none" : "auto",
        }}
      >
        {/* Decorative background circles */}
        <div
          style={{
            position: "absolute",
            top: "-20%",
            right: "-10%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, oklch(0.5 0.04 140 / 0.08), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-15%",
            left: "-10%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, oklch(0.6 0.12 45 / 0.06), transparent 70%)",
            filter: "blur(50px)",
          }}
        />

        {/* Olive branch SVG */}
        <motion.svg
          width="80"
          height="80"
          viewBox="0 0 100 100"
          initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          {/* Branch */}
          <motion.path
            d="M25 75 C35 60, 50 45, 75 25"
            stroke="oklch(0.5 0.04 140)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut", delay: 0.3 }}
          />
          {/* Leaves */}
          <motion.ellipse
            cx="45"
            cy="55"
            rx="8"
            ry="4"
            transform="rotate(-35 45 55)"
            fill="oklch(0.5 0.04 140 / 0.7)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          />
          <motion.ellipse
            cx="55"
            cy="45"
            rx="8"
            ry="4"
            transform="rotate(-45 55 45)"
            fill="oklch(0.5 0.04 140 / 0.6)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          />
          <motion.ellipse
            cx="65"
            cy="35"
            rx="7"
            ry="3.5"
            transform="rotate(-50 65 35)"
            fill="oklch(0.5 0.04 140 / 0.5)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          />
          {/* Right-side leaves */}
          <motion.ellipse
            cx="50"
            cy="52"
            rx="7"
            ry="3.5"
            transform="rotate(25 50 52)"
            fill="oklch(0.6 0.12 45 / 0.5)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          />
          <motion.ellipse
            cx="60"
            cy="40"
            rx="6"
            ry="3"
            transform="rotate(20 60 40)"
            fill="oklch(0.6 0.12 45 / 0.4)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          />
        </motion.svg>

        {/* Restaurant name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: "clamp(2rem, 6vw, 3.5rem)",
            fontWeight: 500,
            color: "oklch(0.94 0.025 85)",
            marginTop: "1.5rem",
            letterSpacing: "0.05em",
            textAlign: "center",
          }}
        >
          Le Philipat
        </motion.h1>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.9 }}
          style={{
            width: "60px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, oklch(0.6 0.12 45 / 0.6), transparent)",
            marginTop: "1rem",
          }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 1.1 }}
          style={{
            fontFamily: '"Dancing Script", cursive',
            fontSize: "clamp(0.9rem, 2.5vw, 1.2rem)",
            color: "oklch(0.6 0.12 45 / 0.8)",
            marginTop: "0.75rem",
            letterSpacing: "0.02em",
            textAlign: "center",
          }}
        >
          Saveurs d'Europe, Chaleur d'Afrique
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          style={{
            fontFamily: '"DM Sans", system-ui, sans-serif',
            fontSize: "0.7rem",
            color: "oklch(0.94 0.025 85 / 0.35)",
            marginTop: "2rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
          }}
        >
          Restaurant · Bar · Pizzeria
        </motion.p>

        {/* Loading dots */}
        <div style={{ display: "flex", gap: "6px", marginTop: "2rem" }}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.2 }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
              style={{
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                backgroundColor: "oklch(0.5 0.04 140 / 0.6)",
              }}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
