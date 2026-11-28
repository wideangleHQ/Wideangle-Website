import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { HeroSection } from "@/components/home/HeroSection";
import { WhatIsWideAngle } from "@/components/home/WhatIsWideAngle";
import { SelectedWork } from "@/components/home/SelectedWork";
import { FourWings } from "@/components/home/FourWings";
import { OurClients } from "@/components/home/clients/OurClients";
import { WhyWideAngle } from "@/components/home/WhyWideAngle";
import { HowWeWork } from "@/components/home/HowWeWork";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] bg-wa-yellow px-4 py-2 text-wa-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      {/* Shared environment for everything after the Hero: one background, not one per section */}
      <div className="relative isolate flex flex-1 flex-col">
        <AmbientBackground />
        <main id="main" className="flex-1">
          <HeroSection />
          <WhatIsWideAngle />
          <SelectedWork />
          <FourWings />
          <OurClients />
          <WhyWideAngle />
          <HowWeWork />
          <ContactSection />
        </main>
        <Footer />
      </div>
      <RevealObserver />
    </>
  );
}
