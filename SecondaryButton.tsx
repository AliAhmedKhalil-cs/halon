// File: components/ui/SecondaryButton.tsx
import Link from "next/link";
import { cn } from "@/lib/utils";
import Magnetic from "@/components/ui/Magnetic";

interface SecondaryButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function SecondaryButton({
  href,
  children,
  className,
}: SecondaryButtonProps) {
  return (
    <Magnetic>
      <Link
        href={href}
        className={cn(
          "inline-flex min-h-[53px] min-w-[256px] items-center justify-center border border-white/55 bg-transparent px-9 py-[18px] font-kumbh text-sm font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-[#fad612] hover:text-[#fad612] focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[#121212]",
          className
        )}
      >
        {children}
      </Link>
    </Magnetic>
  );
}
