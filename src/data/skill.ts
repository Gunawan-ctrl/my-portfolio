import type { Skills, FamiliarSkills } from "@/types/skills";

export const SKILLS: Skills[] = [
  {
    title: "Frontend",
    skills: ["Vue.js", "React", "Nuxt.js"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL"],
  },
  {
    title: "Language",
    skills: ["JavaScript", "TypeScript"],
  },
  {
    title: "Styling",
    skills: ["Tailwind CSS", "CSS Modules", "SASS/SCSS", "Styled Components"],
  },
  {
    title: "State Management",
    skills: ["Pinia", "Redux", "Vuex"],
  },
  {
    title: "Version Control",
    skills: ["Git", "GitHub", "GitLab"],
  },
];

export const FAMILIAR_SKILLS: FamiliarSkills["skills"] = [
  "Rest API",
  "Responsive Design",
  "Component Architecture",
  "Reusable Components",
  "State Management",
  "Performance Optimization",
  "Cross-Browser Compatibility",
  "Version Control (Git)",
  "Testing and Debugging",
  "Continuous Integration/Deployment (CI/CD)",
];
