import Image from "next/image";

export default function VisionMission() {

  return (

    <section className="bg-[#202225] pb-32">

      <div className="layout-container">

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Vision */}

          <div
            className="
              relative

              overflow-hidden

              rounded-[32px]

              border

              border-white/10

              min-h-[360px]
            "
          >

            <Image
              src="/about/vision.jpg"
              alt="Vision"

              fill

              className="object-cover"
            />

            <div
              className="
                absolute
                inset-0

                bg-black/65
              "
            />

            <div
              className="
                relative

                z-10

                flex

                h-full

                flex-col

                justify-center

                items-center

                px-10

                text-center
              "
            >

              <h2
                className="
                  text-4xl

                  font-bold
                "
              >
                Our Vision
              </h2>

              <p
                className="
                  mt-6

                  max-w-md

                  text-lg

                  leading-8

                  text-gray-300
                "
              >

                To become a leading immersive
                digital media company that helps
                businesses present spaces through
                premium virtual experiences.

              </p>

            </div>

          </div>

          {/* Mission */}

          <div
            className="
              relative

              overflow-hidden

              rounded-[32px]

              border

              border-white/10

              min-h-[360px]
            "
          >

            <Image
              src="/about/mission.jpg"
              alt="Mission"

              fill

              className="object-cover"
            />

            <div
              className="
                absolute

                inset-0

                bg-black/65
              "
            />

            <div
              className="
                relative

                z-10

                flex

                h-full

                flex-col

                justify-center

                items-center

                px-10

                text-center
              "
            >

              <h2
                className="
                  text-4xl

                  font-bold
                "
              >
                Our Mission
              </h2>

              <p
                className="
                  mt-6

                  max-w-md

                  text-lg

                  leading-8

                  text-gray-300
                "
              >

                Delivering immersive visual
                experiences with creativity,
                precision, and technology to help
                brands communicate more effectively.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}