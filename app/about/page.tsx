import AboutHero from "@/app/components/about/AboutHero";
import Values from "@/app/components/about/Values";
import VisionMission from "@/app/components/about/VisionMission";

import ContactSection from "@/app/components/sections/ContactSection";

export default function AboutPage() {
  return (

    <main className="bg-[#202225]">

      <AboutHero />

      <Values />

      <VisionMission />

      <ContactSection />

    </main>

  );
}