import Image from "next/image";
import { features } from "@/app/data/features";

export default function Features() {
  return (
    <section className="bg-[#1D1F23] py-32">

      <div className="layout-container">

        {/* Header */}

        <div className="max-w-3xl">

          <span className="uppercase tracking-[0.35em] text-sm font-semibold text-[#9FE870]">
            Interactive Features
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Powerful Features
            <br />
            Built for Immersive Experiences
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            Every virtual tour developed by Mata Projection is designed
            with interactive capabilities that improve user engagement
            and deliver a premium digital experience.
          </p>

        </div>

        {/* Features */}

        <div className="mt-24 space-y-32">

          {features.map((feature) => (

            <div
              key={feature.id}
              className={`
                grid
                items-center
                gap-16
                lg:grid-cols-2
                ${feature.reverse ? "lg:[&>*:first-child]:order-2" : ""}
              `}
            >

              {/* Image */}

              <div className="relative overflow-hidden rounded-3xl border border-white/10">

                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={900}
                  height={600}
                  className="
                    w-full
                    object-cover
                    transition-transform
                    duration-700
                    hover:scale-105
                  "
                />

              </div>

              {/* Text */}

              <div>

                <h3 className="text-3xl font-bold">

                  {feature.title}

                </h3>

                <p className="mt-6 text-lg leading-8 text-gray-400">

                  {feature.description}

                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}