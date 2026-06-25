// File: components/ui/LiquidGlass.tsx
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface LiquidGlassProps {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  style?: CSSProperties;
}

export default function LiquidGlass({
  children,
  className,
  strong = false,
  style,
}: LiquidGlassProps) {
  return (
    <div
      className={cn(strong ? "liquid-glass-strong" : "liquid-glass", className)}
      style={style}
    >
      {children}
    </div>
  );
}
