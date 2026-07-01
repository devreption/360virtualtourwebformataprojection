export type PanoramaScene = {
  id: string;
  title: string;
  image: string;

  initialYaw?: number;
  initialPitch?: number;

  ambience?: string;

  cinematic?: {
    autoRotateSpeed?: number;
    delay?: number;
  };

  hotSpots?: {
    pitch: number;
    yaw: number;
    target: string;
    text: string;
  }[];
};

export type Project = {
  id: number;

  slug: string;

  title: string;

  category: string;

  client?: string;

  location: string;

  thumbnail: string;

  heroImage?: string;

  shortDescription?: string;

  description?: string;

  completedAt?: string;

  featured: boolean;

  services: string[];

  tags?: string[];

  scenes?: PanoramaScene[];
};

export const projects: Project[] = [
  {
    id: 1,

    slug: "jeeva-klui",

    title: "Jeeva Klui",

    category: "Luxury Hospitality",

    client: "Jeeva Klui Resort",

    location: "Lombok, Indonesia",

    thumbnail: "/projects/jeevaklui.jpg",

    heroImage: "/projects/jeevaklui.jpg",

    shortDescription:
      "Luxury beachfront resort with immersive 360° Virtual Tour experience.",

    description:
      "Immersive 360° Virtual Tour experience developed for Jeeva Klui Resort to provide guests with an interactive digital exploration before visiting.",

    completedAt: "2025",

    featured: true,

    services: [
      "360 Virtual Tour",
      "Panorama Photography",
      "Virtual Experience",
    ],

    tags: [
      "Hospitality",
      "Luxury Resort",
      "Tourism",
    ],

    scenes: [
      {
        id: "main",

        title: "Main Deck",

        image: "/panorama/jeeva-klui/001.jpg",

        initialYaw: 180,

        initialPitch: 10,

        ambience: "/sounds/beach-ambience.mp3",

        cinematic: {
          autoRotateSpeed: -2,
          delay: 800,
        },

        hotSpots: [
          {
            pitch: 0,
            yaw: 180,
            target: "pool",
            text: "Go to Pool Area",
          },
        ],
      },

      {
        id: "pool",

        title: "Pool Area",

        image: "/panorama/jeeva-klui/005.jpg",

        initialYaw: -40,

        initialPitch: 0,

        ambience: "/sounds/beach-ambience.mp3",

        hotSpots: [
          {
            pitch: -5,
            yaw: 35,
            target: "main",
            text: "Back to Main",
          },
        ],
      },
    ],
  },
];