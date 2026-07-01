import Image from "next/image";

export default function Values() {

  return (

    <section className="bg-[#202225] pb-16">

      <div className="layout-container">

        <div
          className="
            relative

            overflow-hidden

            rounded-[32px]

            border
            border-white/10

            min-h-[420px]
          "
        >

          <Image
            src="/about/about-values.jpg"
            alt="Values"

            fill

            className="object-cover"
          />

          <div
            className="
              absolute
              inset-0

              bg-black/60
            "
          />

          <div
            className="
              relative

              z-10

              flex

              min-h-[420px]

              items-center

              justify-center

              px-10

              text-center
            "
          >

            <div className="max-w-4xl">

              <h2
                className="
                  text-4xl

                  md:text-5xl

                  font-bold
                "
              >
                Our Values
              </h2>

              <p
                className="
                  mt-8

                  text-lg

                  leading-8

                  text-gray-300
                "
              >

                <span className="font-semibold">

                  Mata Projection

                </span>

                {" "}is a production house specializing
                in{" "}

                <span className="text-[#9FE870]">

                  360° Virtual Tours

                </span>

                {" "}and immersive visual storytelling.

                We help hospitality, tourism, and
                commercial brands create digital
                experiences that feel realistic,
                engaging, and memorable.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}