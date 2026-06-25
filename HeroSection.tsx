// File: components/home/HeroSection.tsx
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import SectionLabel from "@/components/ui/SectionLabel";
import BlurText from "@/components/ui/BlurText";
import StatCard from "@/components/ui/StatCard";
import HeroAtmosphereCanvas from "@/components/home/HeroAtmosphereCanvas";
import FireExtinguisherModel from "@/components/home/FireExtinguisherModel";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#090909] pt-28">
      <div className="absolute inset-0 technical-grid opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(250,214,18,0.18),transparent_34%),radial-gradient(circle_at_16%_76%,rgba(201,37,28,0.22),transparent_34%),linear-gradient(180deg,rgba(9,9,9,0.1),#090909_92%)]" />
      <HeroAtmosphereCanvas />

      <div className="industrial-container relative z-10 grid min-h-[calc(100vh-112px)] items-center gap-12 pb-20 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="max-w-3xl">
          <SectionLabel>Protecting What Matters Most</SectionLabel>

          <BlurText
            text="Advanced Fire Extinguishing Solutions For Every Need"
            className="mt-7 font-kumbh text-[clamp(3rem,6.5vw,7.2rem)] font-semibold leading-[0.92] tracking-[-0.075em]"
          />

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/68 md:text-lg">
            Halon Group delivers certified fire protection systems,
            extinguishers, foam concentrates, pumps, retardants, and safety
            solutions for industrial, commercial, and residential environments.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <PrimaryButton href="/our-products">Explore Products</PrimaryButton>
            <SecondaryButton href="/contact-us">Contact Us</SecondaryButton>
          </div>

          <div className="mt-12 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard value="ISO" label="9001 Certified" />
            <StatCard value="ISO" label="14001 Certified" />
            <StatCard value="ISO" label="45001 Certified" />
            <StatCard value="24/7" label="Industrial Safety" />
          </div>
        </div>

        <div className="relative hidden lg:block">
          <FireExtinguisherModel />
        </div>
      </div>
    </section>
  );
}
