import { Eye } from "lucide-react";

/** Clearly marks simulated content so no demo is mistaken for a live result. */
export default function DemoLabel({ text = "Product Demonstration" }: { text?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/40 bg-amber/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber">
      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
      {text}
    </span>
  );
}
