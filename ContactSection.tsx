// File: components/home/ContactSection.tsx
"use client";

import { FormEvent, useState } from "react";
import AnimatedInput from "@/components/ui/AnimatedInput";
import SectionLabel from "@/components/ui/SectionLabel";

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section className="border-t border-white/10 bg-[#121212] py-24">
      <div className="industrial-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionLabel>Request Support</SectionLabel>
          <h2 className="mt-5 font-kumbh text-4xl font-semibold tracking-[-0.055em] md:text-7xl">
            Start your fire protection request.
          </h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-white/55">
            Tell us about your project, facility, or supply needs. Our team will
            help you choose the right Halon solution.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-8">
          <div className="grid gap-8 md:grid-cols-2">
            <AnimatedInput label="Full Name" name="fullName" required />
            <AnimatedInput label="Company Name" name="companyName" />
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <AnimatedInput label="Email" name="email" type="email" required />
            <AnimatedInput label="Phone" name="phone" />
          </div>

          <AnimatedInput label="Product Interest" name="productInterest" />
          <AnimatedInput label="Message" name="message" textarea required />

          <button
            type="submit"
            className="min-h-[53px] w-full border border-[#fad612] bg-[#fad612] px-9 py-[18px] font-kumbh text-sm font-medium uppercase tracking-[0.16em] text-[#1b2021] md:w-fit md:min-w-[256px]"
          >
            Submit Request
          </button>

          {sent && (
            <p className="text-sm uppercase tracking-[0.18em] text-[#fad612]">
              Request captured successfully. Backend integration will be added later.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
