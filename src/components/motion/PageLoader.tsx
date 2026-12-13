"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "awp_intro_seen_v4";

export function PageLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="awp-brand-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -14,
            transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D1F45] px-6 text-white cursor-pointer"
          role="status"
          aria-live="polite"
          aria-label="Loading Angela Widodo Patent"
        >
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 120 120"
            width={92}
            height={92}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            {/* Subtle concentric track ring matching final outer border (inner 49, outer 56) */}
            <circle
              cx="60"
              cy="60"
              r="52.5"
              fill="none"
              stroke="rgba(44, 179, 74, 0.2)"
              strokeWidth="7"
            />

            {/* Royal Blue Core Circle */}
            <circle cx="60" cy="60" r="49" fill="#2859A5" />

            {/* Perfectly concentric Lime Green progress ring rotated via native SVG coordinates */}
            <g transform="rotate(-90 60 60)">
              <motion.circle
                cx="60"
                cy="60"
                r="52.5"
                fill="none"
                stroke="#2CB34A"
                strokeWidth="7"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
            </g>

            {/* Geometric A & W Gold Monogram */}
            <g
              fill="none"
              stroke="#F2EA49"
              strokeWidth="6.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <motion.path
                d="M37 59 L60 18 L83 59"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.42, delay: 0.14, ease: "easeOut" }}
              />
              <motion.path
                d="M48.5 38.5 L60 58.5 L71.5 38.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.32, delay: 0.3, ease: "easeOut" }}
              />
              <motion.path
                d="M43 59 L43 97 M77 59 L77 97 M43 69 L77 97 M77 69 L43 97"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.42, delay: 0.36, ease: "easeOut" }}
              />
            </g>
          </motion.svg>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.22 }}
            className="mt-5 text-center"
          >
            <p className="text-xl font-extrabold tracking-[0.14em] text-white sm:text-2xl">
              ANGELA <span className="text-[#F2EA49]">&amp;</span> WIDODO
            </p>
            <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-300">
              Intellectual Property Consultant
            </p>
          </motion.div>

          <div
            className="mt-5 h-[2.5px] w-44 overflow-hidden rounded-full bg-white/15"
            aria-hidden="true"
          >
            <motion.div
              className="h-full bg-[#2CB34A]"
              initial={{ scaleX: 0, transformOrigin: "left" }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
