export interface WorkflowStep {
  id: number;
  number: string;
  title: string;
  description: string;
}

export const workflow: WorkflowStep[] = [
  {
    id: 1,
    number: "01",
    title: "Consultation",
    description:
      "Understand your business objectives, target audience, and define the best virtual tour experience.",
  },
  {
    id: 2,
    number: "02",
    title: "On-Site Capture",
    description:
      "Professional 360° photography and data collection using high-quality panoramic equipment.",
  },
  {
    id: 3,
    number: "03",
    title: "Virtual Tour Development",
    description:
      "Panorama stitching, hotspot creation, navigation setup, optimization, and interactive content integration.",
  },
  {
    id: 4,
    number: "04",
    title: "Review & Quality Assurance",
    description:
      "Conduct revisions, testing, and quality checks to ensure a seamless virtual experience.",
  },
  {
    id: 5,
    number: "05",
    title: "Launch & Delivery",
    description:
      "Deploy the completed virtual tour to the website and deliver the final project to the client.",
  },
];