import ProjectCard from "@/app/components/projects/ProjectCard";
import { projects } from "@/app/data/projects";

export default function ProjectsPage() {
  return (
    <main className="bg-[#202225] min-h-screen">

      <section className="pt-40 pb-32">

        <div className="layout-container">
          {/* TITLE */}
        <div className="mb-16">
          <h1 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-[#9FE870]">Projects</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-xl">
            Explore our selected 360 Virtual Tour projects created for
            well-known companies across Indonesia.
          </p>
        </div>

          {/* ================================= */}
          {/* PROJECT GRID */}
          {/* ================================= */}

          <div
            className="
              mt-24

              grid

              gap-8

              md:grid-cols-2

              xl:grid-cols-3
            "
          >

            {projects.map((project) => {

              const hasVirtualTour =
                !!project.scenes?.length;

              return (

                <ProjectCard
                  key={project.id}
                  slug={project.slug}
                  title={project.title}
                  location={project.location}
                  thumbnail={project.thumbnail}
                  hasVirtualTour={hasVirtualTour}
                />

              );

            })}

          </div>

        </div>

      </section>

    </main>
  );
}