import type { Service } from "@/types/services";
import { GlobeCheck } from "lucide-react";

export const SERVICES: Service[] = [
  {
    no: "01",
    title: "Web Development",
    description:
      "I specialize in building responsive and user-friendly websites using modern web technologies. From landing pages to complex web applications, I can help bring your ideas to life.",
    icon: GlobeCheck,
    services: [
      {
        title: "Frontend Development",
      },
      {
        title: "Backend Development",
      },
      {
        title: "Full-Stack Development",
      },
      {
        title: "API Integration",
      },
    ],
  },
  {
    no: "02",
    title: "UI/UX Design",
    description:
      "I create intuitive and visually appealing user interfaces that enhance the user experience. I focus on usability, accessibility, and aesthetics to ensure your product stands out.",
    icon: GlobeCheck,
    services: [
      {
        title: "Wireframing & Prototyping",
      },
      {
        title: "User Interface Design",
      },
      {
        title: "User Experience Optimization",
      },
      {
        title: "Interaction Design",
      },
    ],
  },
  {
    no: "03",
    title: "Performance Optimization",
    description:
      "I optimize web applications for speed and performance, ensuring fast load times and smooth interactions. I use best practices to improve performance and enhance user satisfaction.",
    icon: GlobeCheck,
    services: [
      {
        title: "Code Splitting & Lazy Loading",
      },
      {
        title: "Image Optimization",
      },
      {
        title: "Caching Strategies",
      },
      {
        title: "Performance Audits & Monitoring",
      },
    ],
  },
  {
    no: "04",
    title: "Responsive Design",
    description:
      "I design and develop websites that look great on all devices, from desktops to smartphones. I ensure that your website is fully responsive and provides a seamless experience across different screen sizes.",
    icon: GlobeCheck,
    services: [
      {
        title: "Mobile-First Design",
      },
      {
        title: "Cross-Platform Compatibility",
      },
      {
        title: "Touch-Friendly Interfaces",
      },
      {
        title: "Adaptive Layouts",
      },
    ],
  },
];
