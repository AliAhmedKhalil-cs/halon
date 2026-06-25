// File: components/ui/AnimatedInput.tsx
"use client";

import { InputHTMLAttributes, TextareaHTMLAttributes, useState } from "react";
import { cn } from "@/lib/utils";

type BaseProps = {
  label: string;
  className?: string;
};

type AnimatedInputProps =
  | (BaseProps & InputHTMLAttributes<HTMLInputElement> & { textarea?: false })
  | (BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { textarea: true });

export default function AnimatedInput(props: AnimatedInputProps) {
  const [focused, setFocused] = useState(false);
  const { label, className, textarea, ...rest } = props;

  const commonClasses =
    "peer w-full bg-transparent py-4 text-base text-white outline-none placeholder:text-transparent";

  return (
    <label className={cn("group relative block", className)}>
      <span
        className={cn(
          "pointer-events-none absolute left-0 top-4 text-sm uppercase tracking-[0.18em] text-white/45 transition-all duration-300",
          focused && "top-[-6px] text-[11px] text-[#fad612]"
        )}
      >
        {label}
      </span>

      {textarea ? (
        <textarea
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          onFocus={(event) => {
            setFocused(true);
            rest.onFocus?.(event as never);
          }}
          onBlur={(event) => {
            setFocused(Boolean(event.currentTarget.value));
            rest.onBlur?.(event as never);
          }}
          className={cn(commonClasses, "min-h-[140px] resize-none pt-8")}
        />
      ) : (
        <input
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          onFocus={(event) => {
            setFocused(true);
            rest.onFocus?.(event as never);
          }}
          onBlur={(event) => {
            setFocused(Boolean(event.currentTarget.value));
            rest.onBlur?.(event as never);
          }}
          className={cn(commonClasses, "pt-8")}
        />
      )}

      <span className="absolute bottom-0 left-0 h-px w-full bg-white/20" />
      <span className="absolute bottom-0 left-0 h-px w-0 bg-[#fad612] transition-all duration-500 group-focus-within:w-full" />
    </label>
  );
}
