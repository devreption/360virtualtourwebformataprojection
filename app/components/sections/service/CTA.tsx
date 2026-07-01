import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-[#1D1F23] py-32">

      <div className="layout-container">

        <div
          className="
            rounded-[40px]
            border
            border-white/10
            bg-[#26292E]
            px-10
            py-20
            text-center
            md:px-20
          "
        >

          <span className="uppercase tracking-[0.35em] text-sm font-semibold text-[#9FE870]">
            Ready To Start?
          </span>

          <h2 className="mt-6 text-4xl md:text-6xl font-bold leading-tight">

            Bring Your Space
            <br />
            Into An Immersive Experience

          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-400">

            Let's create an interactive virtual tour that enhances
            your brand, builds trust, and provides unforgettable
            digital experiences for your customers.

          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-6">

            <Link
              href="/contact"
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
              "
            >
              Start Your Project
            </Link>

            <Link
              href="/projects"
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
              View Projects
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}