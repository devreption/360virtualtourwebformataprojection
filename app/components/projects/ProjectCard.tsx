import Image from "next/image";
import Link from "next/link";

type Props = {
  slug: string;
  title: string;
  location: string;
  thumbnail: string;
  hasVirtualTour: boolean;

  category?: string;
  shortDescription?: string;
};

export default function ProjectCard({
  slug,
  title,
  location,
  thumbnail,
  hasVirtualTour,

  category,
  shortDescription,
}: Props) {
  return (
    <Link
      href={`/projects/${slug}`}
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
          src={thumbnail}
          alt={title}
          fill
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black
            via-black/10
            to-transparent
          "
        />

      </div>

      {/* Content */}

      <div className="p-8">

        <p className="text-sm uppercase tracking-[0.25em] text-[#9FE870]">

          {category ||
            (hasVirtualTour
              ? "360 Virtual Tour"
              : "Project")}

        </p>

        <h3 className="mt-3 text-2xl font-semibold">

          {title}

        </h3>

        <p className="mt-4 line-clamp-3 leading-7 text-gray-400">

          {shortDescription ||
            location}

        </p>

        <div
          className="
            mt-8
            flex
            items-center
            justify-between
          "
        >

          <span
            className="
              text-gray-400
              transition-colors
              duration-300
              group-hover:text-white
            "
          >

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
  );
}