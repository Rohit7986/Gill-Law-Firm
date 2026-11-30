import { Scale } from "lucide-react";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center bg-navy text-gold">
        <Scale className="h-6 w-6" aria-hidden />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-xl ${light ? "text-white" : "text-ink"}`}>
          Gill Law Firm
        </span>
        <span
          className={`hidden sm:block text-[10px] font-semibold uppercase tracking-[0.2em] ${
            light ? "text-white/60" : "text-body"
          }`}
        >
          A Professional Law Corporation
        </span>
      </span>
    </span>
  );
}
