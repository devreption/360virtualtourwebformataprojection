import ServiceHero from "@/app/components/sections/service/ServiceHero";
import WhyVirtualTour from "@/app/components/sections/service/WhyVirtualTour";
import Features from "@/app/components/sections/service/Features";
import Workflow from "@/app/components/sections/service/Workflow";
import Showcase from "@/app/components/sections/service/Showcase";
import CTA from "@/app/components/sections/service/CTA";

export default function VirtualTourServicePage() {
  return (
    <main className="bg-[#202225] text-white overflow-x-hidden">

      <ServiceHero />

      <WhyVirtualTour />

      <Features />

      <Workflow />

      <Showcase />

      <CTA />

    </main>
  );
}