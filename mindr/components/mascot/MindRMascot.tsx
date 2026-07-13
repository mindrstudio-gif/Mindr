"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Transition } from "framer-motion";

export type MascotState =
  | "idle"
  | "listening"
  | "thinking"
  | "generating"
  | "success"
  | "concerned";

interface MindRMascotProps {
  state?: MascotState;
  /** Pixel size of the mascot square. */
  size?: number;
  /** Optional friendly message shown in a speech bubble. */
  message?: string;
  /** Where the bubble sits relative to the mascot. */
  bubblePosition?: "top" | "right" | "bottom";
  className?: string;
  /** Accessible label. Defaults to a description of the current state. */
  label?: string;
}

const stateLabels: Record<MascotState, string> = {
  idle: "MindR assistant, resting",
  listening: "MindR assistant, listening",
  thinking: "MindR assistant, thinking",
  generating: "MindR assistant, working on your campaign",
  success: "MindR assistant, celebrating",
  concerned: "MindR assistant, concerned",
};

const loop: Transition = { repeat: Infinity, ease: "easeInOut" };

export default function MindRMascot({
  state = "idle",
  size = 96,
  message,
  bubblePosition = "top",
  className = "",
  label,
}: MindRMascotProps) {
  const reduceMotion = useReducedMotion();

  const busy = state === "thinking" || state === "generating";
  const glowOpacity =
    state === "concerned" ? 0.35 : busy ? 0.95 : state === "success" ? 0.9 : 0.7;

  /* ---- container motion (float / lean / bounce / tilt) ---- */
  const containerAnimate = (() => {
    if (reduceMotion) return { y: 0, rotate: 0 };
    switch (state) {
      case "idle":
        return { y: [0, -6, 0], rotate: 0 };
      case "listening":
        return { y: [0, -4, 0], rotate: -4 };
      case "thinking":
        return { y: [0, -5, 0], rotate: 0 };
      case "generating":
        return { y: [0, -3, 0], rotate: 0 };
      case "success":
        return { y: [0, -14, 0, -6, 0], rotate: 0 };
      case "concerned":
        return { y: 0, rotate: 7 };
    }
  })();

  const containerTransition: Transition =
    state === "success"
      ? { duration: 1.1, ease: "easeOut" }
      : { ...loop, duration: state === "generating" ? 2.4 : 4 };

  /* ---- eyes ---- */
  const eyeOffset = state === "listening" ? -3 : state === "thinking" ? 2 : 0;
  const eyeLift = state === "thinking" ? -2.5 : 0;
  const eyeRy = state === "concerned" ? 3.2 : state === "generating" ? 3.4 : 5;

  const blink = reduceMotion
    ? undefined
    : {
        ry: [eyeRy, 0.6, eyeRy],
      };
  const blinkTransition: Transition = {
    duration: 0.22,
    repeat: Infinity,
    repeatDelay: state === "listening" ? 2.6 : 3.8,
    ease: "easeInOut",
  };

  const bubble = (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          role="status"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 6, scale: reduceMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={[
            "pointer-events-none z-10 max-w-[15rem] rounded-2xl border border-seam bg-surface px-4 py-2.5 text-center text-sm font-medium leading-snug text-snow shadow-card",
            bubblePosition === "top" && "mb-3",
            bubblePosition === "bottom" && "mt-3",
            bubblePosition === "right" && "ml-3 text-left",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div
      className={[
        "inline-flex items-center",
        bubblePosition === "right" ? "flex-row-reverse" : "flex-col",
        bubblePosition === "bottom" ? "flex-col-reverse" : "",
        className,
      ].join(" ")}
    >
      {bubble}
      <motion.div
        animate={containerAnimate}
        transition={containerTransition}
        style={{ width: size, height: size }}
        className="relative"
        role="img"
        aria-label={label ?? stateLabels[state]}
      >
        <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
          <defs>
            <radialGradient id="mindr-glow" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#8FC4FF" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#4DA3FF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#4DA3FF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="mindr-core" cx="50%" cy="38%" r="75%">
              <stop offset="0%" stopColor="#232A3F" />
              <stop offset="100%" stopColor="#0E1119" />
            </radialGradient>
            <linearGradient id="mindr-seam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4DA3FF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#4DA3FF" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* outer glow pulse */}
          <motion.circle
            cx="60"
            cy="60"
            r="46"
            fill="url(#mindr-glow)"
            animate={{
              opacity: reduceMotion
                ? glowOpacity
                : [glowOpacity * 0.7, glowOpacity, glowOpacity * 0.7],
            }}
            transition={reduceMotion ? { duration: 0.4 } : { ...loop, duration: busy ? 1.6 : 3 }}
          />

          {/* success glow ring */}
          {state === "success" && (
            <motion.circle
              cx="60"
              cy="60"
              r="40"
              fill="none"
              stroke="#4DA3FF"
              strokeWidth="2"
              initial={{ opacity: 0.8, r: 40 }}
              animate={
                reduceMotion ? { opacity: [0.8, 0], r: 40 } : { opacity: [0.8, 0], r: [40, 56] }
              }
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            />
          )}

          {/* generating: circular light movement */}
          {state === "generating" &&
            (reduceMotion ? (
              <circle
                cx="60"
                cy="60"
                r="44"
                fill="none"
                stroke="#4DA3FF"
                strokeOpacity="0.5"
                strokeWidth="2.5"
                strokeDasharray="60 216"
                strokeLinecap="round"
              />
            ) : (
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 3.2, ease: "linear" }}
                style={{ originX: "60px", originY: "60px" }}
              >
                <circle
                  cx="60"
                  cy="60"
                  r="44"
                  fill="none"
                  stroke="#4DA3FF"
                  strokeOpacity="0.55"
                  strokeWidth="2.5"
                  strokeDasharray="60 216"
                  strokeLinecap="round"
                />
              </motion.g>
            ))}

          {/* thinking / generating particles */}
          {busy && !reduceMotion && (
            <motion.g
              animate={{ rotate: state === "generating" ? -360 : 360 }}
              transition={{
                repeat: Infinity,
                duration: state === "generating" ? 7 : 5,
                ease: "linear",
              }}
              style={{ originX: "60px", originY: "60px" }}
            >
              <circle cx="60" cy="14" r="2.4" fill="#8FC4FF" opacity="0.9" />
              <circle cx="100" cy="74" r="1.8" fill="#4DA3FF" opacity="0.75" />
              <circle cx="22" cy="82" r="2" fill="#8FC4FF" opacity="0.6" />
            </motion.g>
          )}
          {busy && reduceMotion && (
            <motion.g
              animate={{ opacity: [0.3, 0.9, 0.3] }}
              transition={{ ...loop, duration: 2 }}
            >
              <circle cx="60" cy="14" r="2.4" fill="#8FC4FF" />
              <circle cx="100" cy="74" r="1.8" fill="#4DA3FF" />
              <circle cx="22" cy="82" r="2" fill="#8FC4FF" />
            </motion.g>
          )}

          {/* dark core: soft brain-inspired rounded form */}
          <path
            d="M60 22c14 0 21 7 26 14 6 8 9 16 7 26-2 11-9 19-18 23-9 5-21 5-30 0-9-4-16-12-18-23-2-10 1-18 7-26 5-7 12-14 26-14z"
            fill="url(#mindr-core)"
            stroke="url(#mindr-seam)"
            strokeWidth="1.5"
          />

          {/* inner intelligence glow */}
          <motion.ellipse
            cx="60"
            cy="58"
            rx="24"
            ry="20"
            fill="url(#mindr-glow)"
            animate={{
              opacity: reduceMotion ? 0.8 : [0.55, 0.9, 0.55],
            }}
            transition={reduceMotion ? { duration: 0.4 } : { ...loop, duration: busy ? 1.4 : 2.8 }}
          />

          {/* hemisphere seam — a quiet nod to logic + imagination */}
          <path
            d="M60 30c-3 8-3 14 0 22 3 8 3 16 0 24 -1.5 4 -1.5 7 0 10"
            fill="none"
            stroke="#8FC4FF"
            strokeOpacity="0.35"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* subtle red detail — the ember node */}
          <motion.circle
            cx="79"
            cy="44"
            r="3.2"
            fill="#D8646C"
            animate={{ opacity: reduceMotion ? 0.9 : [0.55, 1, 0.55] }}
            transition={reduceMotion ? { duration: 0.4 } : { ...loop, duration: 2.2 }}
          />

          {/* eyes */}
          {state === "success" ? (
            <g stroke="#EAF4FF" strokeWidth="3.4" strokeLinecap="round" fill="none">
              <path d="M45 60 q5 -7 10 0" />
              <path d="M65 60 q5 -7 10 0" />
            </g>
          ) : (
            <g fill="#EAF4FF">
              <motion.ellipse
                cx={50 + eyeOffset}
                cy={60 + eyeLift}
                rx="4.6"
                ry={eyeRy}
                animate={blink}
                transition={blink ? blinkTransition : undefined}
              />
              <motion.ellipse
                cx={70 + eyeOffset}
                cy={60 + eyeLift}
                rx="4.6"
                ry={eyeRy}
                animate={blink}
                transition={blink ? blinkTransition : undefined}
              />
            </g>
          )}

          {/* gentle mouth for concerned state */}
          {state === "concerned" && (
            <path
              d="M53 74 q7 -3 14 0"
              fill="none"
              stroke="#9AA3B5"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          )}
        </svg>
      </motion.div>
    </div>
  );
}
