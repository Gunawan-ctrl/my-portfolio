import type { ProjectsCategories, Project } from "@/types";
import HeroImage from "@/assets/hero.jpg";

export const PROJECTS_CATEGORIES: ProjectsCategories[] = [
  {
    id: 1,
    value: "all",
    title: "All Projects",
  },
  {
    id: 2,
    value: "business",
    title: "Business",
  },
  {
    id: 3,
    value: "ecommerce",
    title: "E-commerce",
  },
  {
    id: 4,
    value: "portfolio",
    title: "Portfolio",
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Business Website",
    description:
      "A modern business website built with React, TypeScript, and Tailwind CSS.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    category: "business",
    image: HeroImage,
  },
  {
    id: 2,
    title: "E-commerce Platform",
    description:
      "A fully functional e-commerce platform with shopping cart and payment integration.",
    technologies: ["Vue", "JavaScript", "Bootstrap"],
    category: "ecommerce",
    image: HeroImage,
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "A personal portfolio website showcasing projects and skills.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "portfolio",
    image: HeroImage,
  },
  {
    id: 4,
    title: "Task Management App",
    description:
      "A simple task management application with drag-and-drop functionality.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    category: "business",
    image: HeroImage,
  },
  {
    id: 5,
    title: "Blog Platform",
    description:
      "A blogging platform with user authentication and content management.",
    technologies: ["Vue", "JavaScript", "Bootstrap"],
    category: "portfolio",
    image: HeroImage,
  },
  {
    id: 6,
    title: "Social Media Dashboard",
    description:
      "A social media dashboard displaying analytics and user engagement.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "business",
    image: HeroImage,
  },
];

