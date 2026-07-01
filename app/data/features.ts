export interface Feature {
  id: number;
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
}

export const features: Feature[] = [
  {
    id: 1,
    title: "Interactive Hotspot Navigation",
    description:
      "Navigate seamlessly between multiple spaces using interactive hotspots, allowing visitors to explore naturally just like walking through the real location.",
    image: "/features/hotspot.jpg",
  },

  {
    id: 2,
    title: "Multi Scene Panorama",
    description:
      "Connect multiple panoramic scenes into one continuous virtual journey for a more immersive exploration experience.",
    image: "/features/multiscene.jpg",
    reverse: true,
  },

  {
    id: 3,
    title: "Information Pop-up",
    description:
      "Display additional information, descriptions, images, or multimedia content directly inside the virtual tour to enrich the visitor experience.",
    image: "/features/information.jpg",
  },

  {
    id: 4,
    title: "Responsive Experience",
    description:
      "Optimized for desktop, tablet, and mobile devices, ensuring a consistent virtual tour experience across every screen.",
    image: "/features/responsive.jpg",
    reverse: true,
  },
];