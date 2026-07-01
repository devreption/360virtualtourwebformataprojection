import { workflow } from "@/app/data/workflow";

export default function Workflow() {
  return (
    <section className="bg-[#212429] py-32">
      <div className="layout-container">

        {/* Header */}

        <div className="max-w-3xl">

          <span className="uppercase tracking-[0.35em] text-sm font-semibold text-[#9FE870]">
            Our Workflow
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            From Vision
            <br />
            To Immersive Experience
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            Every project follows a structured workflow to ensure
            consistency, quality, and an immersive virtual tour
            experience.
          </p>

        </div>

        {/* Timeline */}

        <div className="mt-24">

          {workflow.map((step, index) => (

            <div
              key={step.id}
              className="grid grid-cols-12 gap-8 border-t border-white/10 py-12"
            >

              {/* Number */}

              <div className="col-span-2 lg:col-span-1">

                <span className="text-3xl font-bold text-[#9FE870]">
                  {step.number}
                </span>

              </div>

              {/* Content */}

              <div className="col-span-10 lg:col-span-11">

                <h3 className="text-2xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-5 max-w-3xl leading-8 text-gray-400">
                  {step.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}