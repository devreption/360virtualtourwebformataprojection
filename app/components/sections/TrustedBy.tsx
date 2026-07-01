"use client";

import Image from "next/image";

const logos = [
  "/logos/logo-1.png",
  "/logos/logo-2.png",
  "/logos/logo-3.png",
  "/logos/logo-4.png",
  "/logos/logo-5.png",
  "/logos/logo-6.png",
  "/logos/logo-7.png",
  "/logos/logo-8.png",
  "/logos/logo-9.png",
  "/logos/logo-10.png",
  "/logos/logo-12.png",
];

export default function TrustedBy() {
  return (
    <section className="relative overflow-hidden bg-[#212429] py-20">

      <div className="layout-container">

        <div
          className="
            grid
            items-center
            gap-12

            lg:grid-cols-[420px_1fr]
          "
        >

          {/* ================= LEFT ================= */}

          <div>

    

             <h2
          className="
            text-2xl md:text-3xl
            font-bold leading-snug
            text-center lg:text-left
          "
        >
          <span className="text-white">
            Trusted by Indonesia&apos;s <br />
          </span>
          <span className="text-[#9FE870]">well-known</span>
          <span className="text-white"> companies</span>
        </h2>


          </div>

          {/* ================= RIGHT ================= */}

          <div className="relative overflow-hidden">

            {/* Fade Left */}

            <div
              className="
                pointer-events-none
                absolute
                left-0
                top-0
                z-10

                h-full
                w-24

                bg-gradient-to-r
                from-[#212429]
                to-transparent
              "
            />

            {/* Fade Right */}

            <div
              className="
                pointer-events-none
                absolute
                right-0
                top-0
                z-10

                h-full
                w-24

                bg-gradient-to-l
                from-[#212429]
                to-transparent
              "
            />

            <div
              className="
                flex
                w-max
                gap-10

                animate-marquee

                hover:[animation-play-state:paused]
              "
            >

              {[...logos, ...logos].map((logo, index) => (

                <div
                  key={index}
                  className="
                    flex

                    h-24
                    w-52

                    items-center
                    justify-center

                    transition-all
                    duration-500

                    opacity-75
                    grayscale

                    hover:opacity-100
                    hover:grayscale-0
                    hover:scale-105
                  "
                >

                  <Image
                    src={logo}
                    alt="Partner Logo"
                    width={200}
                    height={80}
                    className="
                      max-h-full
                      max-w-full
                      h-auto
                      object-contain
                    "
                  />

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}