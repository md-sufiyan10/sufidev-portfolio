import { projects } from "@/components/projects/project-data";

export const blogCategories = ["All Posts", "Java", "Spring Boot", "React", "Next.js", "Projects", "Case Study", "Tips"];

export const articles = [
  {
    id: "java-collections",
    title: "Java Collections Framework — A Complete Guide",
    category: "Java",
    description: "A practical overview of lists, sets, maps and choosing the right collection for everyday Java code.",
    image: "/images/projects/recruitment-admin-preview.png",
    imageAlt: "Recruitment dashboard preview used as an illustrative article thumbnail",
    tags: ["Java", "Backend"],
    readingTime: 8,
  },
  {
    id: "spring-rest",
    title: "Build REST APIs with Spring Boot — Best Practices",
    category: "Spring Boot",
    description: "Organize controllers, validation and service logic into a clear API structure that is easier to maintain.",
    image: "/images/projects/online-exam-admin-preview.png",
    imageAlt: "Exam management dashboard preview used as an illustrative article thumbnail",
    tags: ["Spring Boot", "REST APIs"],
    readingTime: 10,
  },
  {
    id: "react-fundamentals",
    title: "React Fundamentals — From Basics to Components",
    category: "React",
    description: "A focused guide to components, props, state and the patterns behind reusable interfaces.",
    image: "/images/projects/coretech-preview.png",
    imageAlt: "CoreTech website preview used as an illustrative article thumbnail",
    tags: ["React", "Frontend"],
    readingTime: 9,
  },
  {
    id: "nextjs-start",
    title: "Getting Started with Next.js — A Developer’s Guide",
    category: "Next.js",
    description: "Learn how routes, layouts and server-rendered pages fit together in a modern Next.js project.",
    image: "/images/projects/projects-hero-art.png",
    imageAlt: "Laptop illustration used as an illustrative Next.js article thumbnail",
    tags: ["Next.js", "React"],
    readingTime: 9,
  },
  {
    id: "full-stack-recruitment",
    title: "Full-Stack Project: Recruitment Management System",
    category: "Projects",
    description: "A look at how a recruitment workflow can connect a public website with an admin management experience.",
    image: "/images/projects/novel-talent-preview.png",
    imageAlt: "Illustrative Novel Talent recruitment platform preview",
    tags: ["Full-Stack", "Projects"],
    readingTime: 15,
  },
  {
    id: "exam-case-study",
    title: "Case Study: Online Exam Portal Architecture",
    category: "Case Study",
    description: "An overview of exam, question, student and results management in an examination portal.",
    image: "/images/projects/online-exam-preview.png",
    imageAlt: "Illustrative Online Exam Portal preview",
    tags: ["Case Study", "Spring Boot"],
    readingTime: 12,
  },
  {
    id: "coretech-case-study",
    title: "Case Study: CoreTech IT Solutions",
    category: "Case Study",
    description: "How a service business website can support repair bookings and operational management.",
    image: "/images/projects/it-service-admin-preview.png",
    imageAlt: "Illustrative CoreTech repair service dashboard preview",
    tags: ["Case Study", "React"],
    readingTime: 11,
  },
  {
    id: "backend-architecture",
    title: "Understanding Backend Architecture",
    category: "Tips",
    description: "A beginner-friendly look at separating API, business and data access responsibilities.",
    image: "/images/projects/stigmattraction-preview.png",
    imageAlt: "Illustrative dating application preview used for a backend architecture article",
    tags: ["Java", "REST APIs"],
    readingTime: 10,
  },
];

export const featuredArticle = {
  title: "My Web Development Projects — Complete Overview",
  description: "A detailed overview of the real-world projects represented in this portfolio, including their goals, features and development learnings.",
  image: "/images/projects/projects-hero-art.png",
  imageAlt: "Laptop illustration representing SufiDev web development projects",
  readingTime: 12,
};

export const projectSpotlights = projects.map((project) => ({
  ...project,
  caseStudyHref: "",
  liveUrl: project.id === "coretech"
    ? "https://coretech-it-solution.vercel.app/"
    : project.id === "novel-talent"
      ? "https://novel-talent-solutions.vercel.app/"
      : "",
  categoryLabel: project.categoryLabel || (project.brand === "novel" ? "Recruitment Website" : project.brand === "coretech" ? "IT Hardware Website" : project.brand === "stigma" ? "Dating Application" : "Exam Management System"),
}));

export const blogTags = ["Java", "Spring Boot", "React", "Next.js", "Full-Stack", "Projects", "Case Study", "REST APIs", "MySQL", "Web Development"];
