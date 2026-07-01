import Image from "next/image";
import Link from "next/link";

import { projects } from "@/app/data/projects";

export default function Showcase() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  return (
    <section className="bg-[#212429] py-32">
      <div className="layout-container">

        {/* Section Header */}

        <div className="max-w-3xl">

          <span className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9FE870]">
            Featured Projects
          </span>

          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Discover Our
            <br />
            Selected Virtual Tours
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            Explore immersive virtual tour experiences developed
            by Mata Projection for hospitality, tourism,
            commercial spaces, and premium destinations.
          </p>

        </div>

        {/* Project Grid */}

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {featuredProjects.map((project) => (

            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="
                group
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-[#26292E]
                transition-all
                duration-500
                hover:border-[#9FE870]/40
              "
            >

              {/* Cover */}

              <div className="relative aspect-[4/5] overflow-hidden">

                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                />

                {/* Gradient */}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

              </div>

              {/* Content */}

              <div className="p-8">

                <p className="text-sm uppercase tracking-[0.25em] text-[#9FE870]">
                  {project.category}
                </p>

                <h3 className="mt-3 text-2xl font-semibold">
                  {project.title}
                </h3>

                <p className="mt-4 line-clamp-3 leading-7 text-gray-400">
                  {project.shortDescription}
                </p>

                <div className="mt-8 flex items-center justify-between">

                  <span className="text-gray-400 transition-colors duration-300 group-hover:text-white">
                    Explore Virtual Tour
                  </span>

                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/20
                      transition-all
                      duration-300
                      group-hover:border-[#9FE870]
                      group-hover:bg-[#9FE870]
                      group-hover:text-black
                    "
                  >
                    →
                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </section>
  );
}