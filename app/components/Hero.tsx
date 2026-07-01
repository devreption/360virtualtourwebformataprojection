"use client";

import Image from "next/image";
import Link from "next/link";

const socials = [
  {
    name: "instagram",
    href: "https://instagram.com/mata.projection",
  },
  {
    name: "tiktok",
    href: "https://tiktok.com/@mata.projection",
  },
  {
    name: "linkedin",
    href: "https://linkedin.com/company/mataprojection",
  },
];

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* ========================= */}
      {/* Background */}
      {/* ========================= */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="hero-cinematic-motion absolute inset-0">

          <Image
            src="/backghero.jpg"
            alt="Mata Projection Hero"
            fill
            priority
            className="object-cover"
          />

        </div>

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-black/30" />

        {/* Cinematic Vignette */}

        <div
          className="
            absolute
            inset-0
            pointer-events-none
            bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,.75)_120%)]
          "
        />

      </div>

      {/* ========================= */}
      {/* Hero Content */}
      {/* ========================= */}

      <div className="relative z-10 flex h-full items-center justify-center">

        <div className="layout-container">

          <div
            className="
              mx-auto
              max-w-5xl
              text-center
            "
          >

            {/* Headline */}

            <h1
              className="
                text-4xl
                font-bold
                leading-tight
                text-white

                md:text-6xl

                xl:text-7xl
              "
            >

              Reach Every Place

              <br />

              Through Your Finger

            </h1>

            {/* Description */}

            <p
              className="
                mx-auto
                mt-8
                max-w-3xl
                text-base
                leading-8
                text-white/80

                md:text-lg
              "
            >

              Technology is advancing rapidly. The significance of
              digitalization has made every business sector more
              competitive. Present your space through immersive
              360° Virtual Tour experiences that build trust and
              engage customers before they even arrive.

            </p>
                        {/* ========================= */}
            {/* CTA */}
            {/* ========================= */}

            <div className="mt-12 flex justify-center">

              <Link
                href="/projects"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3

                  rounded-full

                  border
                  border-white/60

                  bg-white/10
                  backdrop-blur-md

                  px-10
                  py-4

                  text-sm
                  font-medium
                  uppercase
                  tracking-[0.25em]

                  transition-all
                  duration-500

                  hover:border-[#9FE870]
                  hover:bg-white/20
                  hover:shadow-[0_0_30px_rgba(159,232,112,.35)]
                "
              >

                SEE PROJECTS

              </Link>

            </div>

            {/* ========================= */}
            {/* Social Media */}
            {/* ========================= */}

            <div
              className="
                mt-6
                flex
                items-center
                justify-center
                gap-7
              "
            >

              {socials.map((social) => (

                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group
                    transition-all
                    duration-300
                  "
                >

                  <Image
                    src={`/icons/${social.name}.png`}
                    alt={social.name}
                    width={22}
                    height={22}
                    className="
                      opacity-70

                      transition-all
                      duration-300

                      group-hover:-translate-y-1
                      group-hover:scale-110
                      group-hover:opacity-100
                      group-hover:drop-shadow-[0_0_10px_#9FE870]
                    "
                  />

                </a>

              ))}

            </div>

          </div>

        </div>

      </div>
            {/* ========================= */}
      

    </section>
  );
}