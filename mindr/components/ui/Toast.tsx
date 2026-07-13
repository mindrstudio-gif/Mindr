"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, Info } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ToastMessage {
  id: number;
  text: string;
  tone: "success" | "info";
}

const ToastContext = createContext<(text: string, tone?: "success" | "info") => void>(
  () => undefined
);

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const counter = useRef(0);
  const reduceMotion = useReducedMotion();

  const showToast = useCallback((text: string, tone: "success" | "info" = "success") => {
    const id = ++counter.current;
    setToasts((t) => [...t, { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((toast) => toast.id !== id));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 px-4"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-seam bg-raised px-4 py-3 text-base font-medium text-snow shadow-lift"
            >
              {toast.tone === "success" ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
              ) : (
                <Info className="h-5 w-5 shrink-0 text-pulse" aria-hidden="true" />
              )}
              {toast.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
