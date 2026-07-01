import { notFound } from "next/navigation";
import { projects } from "@/app/data/projects";
import PanoramaViewer from "@/app/components/panorama/PanoramaViewer";
import ProjectCard from "@/app/components/projects/ProjectCard";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const project = projects.find(
    (p) => p.slug === slug
  );

  if (!project) notFound();

  const relatedProjects = projects
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (

    <main className="bg-[#202225] min-h-screen">

      <section className="pt-40 pb-32">

        <div className="layout-container">

          {/* ================================= */}
          {/* HERO */}
          {/* ================================= */}

          <div className="max-w-4xl">

            <span
              className="
                uppercase
                tracking-[0.35em]
                text-sm
                font-semibold
                text-[#9FE870]
              "
            >
              Virtual Tour Project
            </span>

            <h1
              className="
                mt-5

                text-5xl

                md:text-6xl

                lg:text-7xl

                font-bold

                leading-[1.05]
              "
            >

              {project.title}

            </h1>

            <p
              className="
                mt-4

                text-lg

                text-gray-400
              "
            >

              {project.location}

            </p>

            {project.description && (

              <p
                className="
                  mt-8

                  max-w-3xl

                  text-lg

                  leading-8

                  text-gray-400
                "
              >

                {project.description}

              </p>

            )}

          </div>

          {/* ================================= */}
          {/* VIEWER */}
          {/* ================================= */}

          <div
            className="
              mt-16

              overflow-hidden

              rounded-[32px]

              border
              border-white/10

              bg-black

              shadow-[0_20px_60px_rgba(0,0,0,.25)]
            "
          >

            {project.scenes?.length ? (

              <PanoramaViewer
                scenes={project.scenes}
              />

            ) : (

              <img
                src={project.thumbnail}
                alt={project.title}
                className="
                  h-[600px]
                  w-full
                  object-cover
                "
              />

            )}

          </div>

          {/* ================================= */}
          {/* PROJECT INFO */}
          {/* ================================= */}

          <div
            className="
              mt-16

              grid

              gap-8

              md:grid-cols-4
            "
          >

            <InfoCard
              title="Location"
              value={project.location}
            />

            <InfoCard
              title="Category"
              value="Virtual Tour"
            />

            <InfoCard
              title="Technology"
              value="Pannellum"
            />

            <InfoCard
              title="Platform"
              value="Web Based"
            />

          </div>

          {/* ================================= */}
          {/* RELATED */}
          {/* ================================= */}

          {relatedProjects.length > 0 && (

            <div className="mt-32">

              <span
                className="
                  uppercase

                  tracking-[0.35em]

                  text-sm

                  font-semibold

                  text-[#9FE870]
                "
              >
                Related Projects
              </span>

              <h2
                className="
                  mt-5

                  text-4xl

                  md:text-5xl

                  font-bold
                "
              >

                Explore More Experiences

              </h2>

              <div
                className="
                  mt-16

                  grid

                  gap-8

                  md:grid-cols-2

                  xl:grid-cols-3
                "
              >

                {relatedProjects.map((project) => (

                  <ProjectCard
                    key={project.id}
                    slug={project.slug}
                    title={project.title}
                    location={project.location}
                    thumbnail={project.thumbnail}
                    hasVirtualTour={
                      !!project.scenes?.length
                    }
                  />

                ))}

              </div>

            </div>

          )}

        </div>

      </section>

    </main>

  );

}

/* ================================= */
/* INFO CARD */
/* ================================= */

function InfoCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {

  return (

    <div
      className="
        rounded-[24px]

        border
        border-white/10

        bg-white/[0.03]

        p-8
      "
    >

      <p
        className="
          text-xs

          uppercase

          tracking-[0.25em]

          text-[#9FE870]
        "
      >

        {title}

      </p>

      <p
        className="
          mt-4

          text-lg

          font-semibold
        "
      >

        {value}

      </p>

    </div>

  );

}