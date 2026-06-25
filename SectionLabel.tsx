// File: components/ui/SectionLabel.tsx
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "font-kumbh text-xs font-semibold uppercase tracking-[0.34em] text-[#fad612]",
        className
      )}
    >
      {children}
    </p>
  );
}
