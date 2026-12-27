import {
  Project,
  Service,
  Skill,
  SkillCategory,
  SkillLevel,
  SocialLink,
  Stat,
  Developer,
} from "@/types";

export const profile: Developer & { title: string; location: string; tagline: string } = {
  name: "Syed Bayzid",
  email: "syedbayzid@example.com", // TODO: put your real email
  role: "MERN Stack Developer",
  title: "MERN Stack Developer | Frontend Developer",
  location: "Bangladesh",
  tagline:
    "Crafting beautiful, scalable web applications with modern technologies. Passionate about clean code, user experience, and bringing ideas to life.",
};

// TUPLES
export const socials: SocialLink[] = [
  ["GitHub", "https://github.com/syed-bayzid"],
  ["LinkedIn", "https://www.linkedin.com/"], // TODO: your LinkedIn profile URL
  ["Facebook", "https://www.facebook.com/"], // TODO: your Facebook profile URL
];

export const stats: Stat[] = [
  [6, "+", "Projects built"],
  [15, "+", "Technologies"],
  [100, "%", "Responsive design"],
];

export const skillsSeed: Skill[] = [
  { id: 1, name: "HTML5", category: SkillCategory.Frontend, level: SkillLevel.Advanced },
  { id: 2, name: "CSS3", category: SkillCategory.Frontend, level: SkillLevel.Advanced },
  { id: 3, name: "JavaScript", category: SkillCategory.Frontend, level: SkillLevel.Advanced },
  { id: 4, name: "TypeScript", category: SkillCategory.Frontend, level: SkillLevel.Intermediate },
  { id: 5, name: "React.js", category: SkillCategory.Frontend, level: SkillLevel.Advanced },
  { id: 6, name: "Next.js", category: SkillCategory.Frontend, level: SkillLevel.Intermediate },
  { id: 7, name: "Tailwind CSS", category: SkillCategory.Frontend, level: SkillLevel.Advanced },
  { id: 8, name: "DaisyUI", category: SkillCategory.Frontend, level: SkillLevel.Advanced },
  { id: 9, name: "Node.js", category: SkillCategory.Backend, level: SkillLevel.Intermediate },
  { id: 10, name: "Express.js", category: SkillCategory.Backend, level: SkillLevel.Intermediate },
  { id: 11, name: "JWT Auth", category: SkillCategory.Backend, level: SkillLevel.Intermediate },
  { id: 12, name: "MongoDB", category: SkillCategory.Database, level: SkillLevel.Intermediate },
  { id: 13, name: "Firebase", category: SkillCategory.Database, level: SkillLevel.Intermediate },
  { id: 14, name: "Git & GitHub", category: SkillCategory.Tools, level: SkillLevel.Advanced },
  { id: 15, name: "VS Code", category: SkillCategory.Tools, level: SkillLevel.Advanced },
];

export const projectsSeed: Project[] = [
  {
    id: "estatebridge",
    title: "EstateBridge",
    description:
      "Real estate platform where buyers browse properties, agents list homes and admins verify listings. Built with Next.js and role-based dashboards.",
    tech: ["Next.js", "MongoDB", "Tailwind CSS", "NextAuth"],
    status: "in-progress",
    featured: true,
    links: { github: "https://github.com/syed-bayzid" },
  },
  {
    id: "eshopbd",
    title: "e-shopBD",
    description:
      "Responsive e-commerce web app with product search, cart, checkout and authentication using Next.js App Router and server route handlers.",
    tech: ["Next.js", "MongoDB", "NextAuth", "Tailwind CSS"],
    status: "live",
    featured: true,
    links: { github: "https://github.com/syed-bayzid" },
  },
  {
    id: "career-compass",
    title: "Career Compass",
    description:
      "Full-stack job application tracker. Users register, log in and add, update or delete their job applications in one place.",
    tech: ["React", "Express.js", "MongoDB", "JWT"],
    status: "live",
    featured: true,
    links: { github: "https://github.com/syed-bayzid" },
  },
  {
    id: "workstream",
    title: "WorkStream",
    description:
      "Smart project & team management platform with dashboards, tasks, teams and a community page for sharing resources.",
    tech: ["Next.js", "Tailwind CSS", "MongoDB"],
    status: "in-progress",
    featured: false,
    links: { github: "https://github.com/syed-bayzid" },
  },
  {
    id: "community-nexus",
    title: "Community Nexus",
    description:
      "MERN stack forum where members create posts, comment, vote and admins manage reports and announcements.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    status: "live",
    featured: false,
    links: { github: "https://github.com/syed-bayzid" },
  },
  {
    id: "enrollio",
    title: "Enrollio",
    description:
      "Course management system: browse available courses, enroll in them and view your enrolled courses from a personal dashboard.",
    tech: ["React", "Firebase", "Express.js", "MongoDB"],
    status: "live",
    featured: false,
    links: { github: "https://github.com/syed-bayzid" },
  },
];

export const servicesSeed: Service[] = [
  {
    id: 1,
    title: "Web Development",
    description: "Building responsive and performant web applications using modern technologies and best practices.",
    icon: "code",
  },
  {
    id: 2,
    title: "MERN Stack Development",
    description: "Building full-stack applications using MongoDB, Express, React, and Node.js for scalable web solutions.",
    icon: "layers",
  },
  {
    id: 3,
    title: "Frontend Development",
    description: "Creating visually appealing and interactive user interfaces using React, Tailwind CSS, and modern frontend tools.",
    icon: "palette",
  },
  {
    id: 4,
    title: "Responsive Design",
    description: "Designing websites optimized for mobile, tablet, and desktop screens to ensure the best user experience.",
    icon: "smartphone",
  },
];
