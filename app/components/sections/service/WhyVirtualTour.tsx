import {
  ShieldCheck,
  MousePointerClick,
  Clock3,
  Globe,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Increase Trust",
    description:
      "Build customer confidence by allowing them to explore every corner of your property before visiting.",
  },
  {
    icon: MousePointerClick,
    title: "Interactive Experience",
    description:
      "Create engaging journeys with clickable hotspots, media, and detailed information inside the virtual tour.",
  },
  {
    icon: Clock3,
    title: "24/7 Digital Marketing",
    description:
      "Your virtual tour is available anytime, helping potential customers discover your business around the clock.",
  },
  {
    icon: Globe,
    title: "Cross Platform",
    description:
      "Accessible seamlessly across desktop, tablet, and mobile devices through any modern web browser.",
  },
];

export default function WhyVirtualTour() {
  return (
    <section className="py-32 bg-[#212429]">
      <div className="layout-container">

        {/* Header */}
        <div className="grid lg:grid-cols-12">

          <div className="lg:col-span-7">

            <span className="uppercase tracking-[0.35em] text-sm font-semibold text-[#9FE870]">
              Why Virtual Tour
            </span>

            <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Transform Physical Spaces
              <br />
              Into Interactive Experiences
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
              Virtual Tour technology enables businesses to present
              immersive digital experiences that increase customer
              engagement, strengthen brand credibility, and improve
              marketing effectiveness through interactive visual content.
            </p>

          </div>

        </div>

        {/* Cards */}
        <div className="mt-24 grid gap-8 md:grid-cols-2">

          {benefits.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#9FE870]"
              >

                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#9FE870]/10 transition-all duration-300 group-hover:bg-[#9FE870]">

                  <Icon
                    size={30}
                    className="text-[#9FE870] transition-all duration-300 group-hover:text-black"
                  />

                </div>

                <h3 className="text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-gray-400">
                  {item.description}
                </p>

              </div>

            );

          })}

        </div>
      </div>
    </section>
  );
}