// File: components/ui/PrimaryButton.tsx
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Magnetic from "@/components/ui/Magnetic";

interface PrimaryButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function PrimaryButton({
  href,
  children,
  className,
}: PrimaryButtonProps) {
  return (
    <Magnetic>
      <Link
        href={href}
        className={cn(
          "group inline-flex min-h-[53px] min-w-[256px] items-center justify-center gap-3 border border-[#fad612] bg-[#fad612] px-9 py-[18px] font-kumbh text-sm font-medium uppercase tracking-[0.16em] text-[#1b2021] transition-transform duration-300 hover:scale-[1.015] focus:outline-none focus:ring-2 focus:ring-[#fad612] focus:ring-offset-2 focus:ring-offset-[#121212]",
          className
        )}
      >
        <span>{children}</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </Link>
    </Magnetic>
  );
}
