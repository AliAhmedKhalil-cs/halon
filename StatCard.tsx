// File: components/ui/StatCard.tsx
import { cn } from "@/lib/utils";
import LiquidGlass from "@/components/ui/LiquidGlass";

interface StatCardProps {
  value: string;
  label: string;
  className?: string;
}

export default function StatCard({ value, label, className }: StatCardProps) {
  return (
    <LiquidGlass
      className={cn(
        "rounded-[24px] px-5 py-4 text-left",
        className
      )}
    >
      <p className="font-kumbh text-2xl font-semibold tracking-[-0.04em] text-white md:text-3xl">
        {value}
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/55">
        {label}
      </p>
    </LiquidGlass>
  );
}
