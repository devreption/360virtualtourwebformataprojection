import Link from "next/link";

export default function ServiceHero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* ========================= */}
      {/* Background Video */}
      {/* ========================= */}

      <video
        autoPlay
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/HRLservice.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* ========================= */}
      {/* Dark Overlay */}
      {/* ========================= */}

      <div className="absolute inset-0 bg-black/60" />

      {/* ========================= */}
      {/* Content */}
      {/* ========================= */}

      <div className="relative z-10 w-full">
        <div className="layout-container">
          <div className="grid lg:grid-cols-12 items-center">

            {/* Left Content */}

            <div className="lg:col-span-7">

              <p className="uppercase tracking-[0.35em] text-sm text-[#9FE870] font-semibold">
                360° Virtual Tour
              </p>

              <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
                Experience Your Space
                <br />
                Before Anyone Else.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300">
                Deliver immersive digital experiences through interactive
                360° Virtual Tours. Showcase hotels, resorts, villas,
                cafés, commercial spaces, and real estate with premium
                visual storytelling.
              </p>

              {/* CTA */}

              <div className="mt-12 flex flex-wrap gap-5">

                <Link
                  href="/projects"
                  className="
                    rounded-full
                    bg-[#9FE870]
                    px-8
                    py-4
                    font-semibold
                    text-black
                    transition-all
                    duration-300
                    hover:scale-105
                    hover:shadow-[0_0_25px_rgba(57,255,20,.35)]
                  "
                >
                  Explore Projects
                </Link>

                <Link
                  href="/contact"
                  className="
                    rounded-full
                    border
                    border-white
                    px-8
                    py-4
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-white
                    hover:text-black
                  "
                >
                  Contact Us
                </Link>

              </div>

              {/* Statistics */}

              <div className="mt-20 grid grid-cols-3 gap-10 max-w-xl">

                <div>
                  <h3 className="text-4xl font-bold text-[#9FE870]">
                    150+
                  </h3>
                  <p className="mt-2 text-gray-400">
                    Projects
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-[#9FE870]">
                    20+
                  </h3>
                  <p className="mt-2 text-gray-400">
                    Cities
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-[#9FE870]">
                    100%
                  </h3>
                  <p className="mt-2 text-gray-400">
                    Responsive
                  </p>
                </div>

              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}