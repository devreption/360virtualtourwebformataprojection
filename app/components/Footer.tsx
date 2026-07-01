import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#212429]">
      {/* ELECTRIC GREEN LINE */}
      <div className="mt-24 h-[2px] bg-[#9FE870]" />

      {/* MAIN FOOTER */}
      <div className="layout-container py-16">

        {/* GRID UTAMA */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-16 text-sm text-gray-300">

          {/* LEFT : COPYRIGHT */}
          <div className="flex flex-col gap-3">
            <p className="uppercase tracking-wider text-xs text-white">
              Copyright
            </p>
            <p className="leading-tight">
              © 2025 Mata Projection.<br />
              All rights reserved.<br />
              Code by Arvhmn
            </p>
          </div>

          {/* RIGHT : INFO GROUP */}
          <div className="flex flex-col gap-10 md:flex-row md:gap-16">

            {/* LOCATION */}
            <div className="flex flex-col gap-3">
              <p className="uppercase tracking-wider text-xs text-white">
                Location
              </p>
              <p>Jakarta, Indonesia</p>
            </div>

            {/* EMAIL */}
            <div className="flex flex-col gap-3">
              <p className="uppercase tracking-wider text-xs text-white">
                Email
              </p>
              <p className="break-all md:break-normal">
                mata.projection.360@gmail.com
              </p>
            </div>

            {/* CALL US */}
            <div className="flex flex-col gap-3">
              <p className="uppercase tracking-wider text-xs text-white">
                Call Us
              </p>
              <a
                href="https://wa.me/6282298564176"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group w-fit"
              >
                <Image
                  src="/icons/whatsapp.png"
                  alt="WhatsApp"
                  width={18}
                  height={18}
                  className="
                    transition duration-300
                    opacity-70
                    group-hover:opacity-100
                    group-hover:scale-110
                    group-hover:drop-shadow-[0_0_8px_#39FF14]
                  "
                />
                <span className="transition group-hover:text-white">
                  +62 822 9856 4176
                </span>
              </a>
            </div>

            {/* FOLLOW US */}
            <div className="flex flex-col gap-3">
              <p className="uppercase tracking-wider text-xs text-white">
                Follow Us
              </p>
              <div className="flex items-center gap-4">

                <a
                  href="https://instagram.com/mata.projection"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/icons/instagram.png"
                    alt="Instagram"
                    width={20}
                    height={20}
                    className="
                      transition duration-300
                      opacity-70
                      hover:opacity-100
                      hover:scale-110
                      hover:drop-shadow-[0_0_8px_#39FF14]
                    "
                  />
                </a>

                <a
                  href="https://tiktok.com/@mata.projection"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/icons/tiktok.png"
                    alt="TikTok"
                    width={20}
                    height={20}
                    className="
                      transition duration-300
                      opacity-70
                      hover:opacity-100
                      hover:scale-110
                      hover:drop-shadow-[0_0_8px_#39FF14]
                    "
                  />
                </a>

                <a
                  href="https://linkedin.com/company/mataprojection"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/icons/linkedin.png"
                    alt="LinkedIn"
                    width={20}
                    height={20}
                    className="
                      transition duration-300
                      opacity-70
                      hover:opacity-100
                      hover:scale-110
                      hover:drop-shadow-[0_0_8px_#39FF14]
                    "
                  />
                </a>

              </div>
            </div>

          </div>
        </div>
      </div>


    </footer>
  );
}
