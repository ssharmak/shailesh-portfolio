export const profile = {
  name: "Shailesh Sharma K",
  initials: "SS",
  role: "Backend Developer, Full-Stack Developer",
  location: "Kasaragod, Kerala, India",
  email: process.env.EMAIL ?? "",
  phone: process.env.PHONE ?? "",
  linkedin: process.env.LINKEDIN_URL ?? "",
  github: process.env.GITHUB_URL ?? "",
  resumeUrl: process.env.RESUME_URL ?? "",
  summary:
    "I build practical backend systems and full-stack applications, with a focus on clean APIs, reliable data flows, and thoughtful implementation. My day-to-day tools include JavaScript, TypeScript, Node.js, NestJS, PostgreSQL, and MongoDB.",
  availability: "Open to software developer opportunities",
};

export const highlights = [
  { value: "3", label: "Internship experiences" },
  { value: "4+", label: "Projects built" },
  { value: "8.59", label: "B.E. CGPA" },
];

export const experience = [
  {
    company: "Softkea Tech Private Limited",
    role: "Backend Intern",
    period: "Feb 2026 — Aug 2026",
    location: "Internship",
    description:
      "Worked on backend modules in a production codebase, focusing on API development, reliability, and database-backed features.",
    points: [
      "Resolved high-priority production issues in document and PDF generation workflows, improving output correctness and service reliability.",
      "Designed a configuration-driven end-to-end testing framework for a simulation module.",
      "Implemented terms-of-service acceptance with role-based guards and database migrations using NestJS and TypeORM.",
      "Built REST APIs with DTO validation, authentication, and structured request-response handling.",
      "Extended PostgreSQL schemas and implemented email and PDF generation triggers.",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "REST APIs"],
  },
  {
    company: "AI MERU Tech Solutions Pvt. Ltd.",
    role: "Developer Trainee",
    period: "Aug 2025 — Oct 2025",
    location: "Internship",
    description:
      "Contributed to an admin dashboard and its supporting backend functionality.",
    points: [
      "Developed dashboard interfaces for managing application data, user roles, and workflows.",
      "Implemented Flask REST APIs and CRUD functionality.",
      "Worked with structured data models and integrated database operations.",
    ],
    stack: ["Python", "Flask", "REST APIs", "Dashboard Development"],
  },
  {
    company: "Evolve Tech",
    role: "Software Development Intern",
    period: "Feb 2025 — Jul 2025",
    location: "Internship",
    description:
      "Worked with a development team on client-facing modules and application integrations.",
    points: [
      "Developed application modules using modern web technologies.",
      "Integrated REST APIs and improved database interactions.",
    ],
    stack: ["Web Development", "REST APIs", "Database Integration"],
  },
];

export type Project = {
  number: string;
  name: string;
  type: string;
  period: string;
  description: string;
  details: string[];
  stack: string[];
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Public Grievance System",
    type: "Full-stack application",
    period: "Dec 2025",
    description:
      "A grievance management platform that helps users submit and track complaints while giving administrators tools to manage and resolve them.",
    details: [
      "Built a mobile application with React Native, Expo, TypeScript, and NativeWind.",
      "Developed a Node.js and Express backend with JWT authentication and role-based access.",
      "Designed MongoDB schemas and REST APIs for user and admin workflows.",
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "AWS",
    ],
    github: "",
    demo: "",
  },
  {
    number: "02",
    name: "Live Flight Insights Dashboard",
    type: "Data dashboard",
    period: "Jun 2025",
    description:
      "A dashboard that displays live flight information by retrieving data from an external aviation API and managing datasets in Google BigQuery.",
    details: [
      "Integrated the Aviationstack API to retrieve flight information.",
      "Built interactive dashboard views with Streamlit.",
      "Used BigQuery to store and manage flight datasets with refresh logic.",
    ],
    stack: ["Python", "Streamlit", "BigQuery", "Aviationstack API"],
    github: "",
    demo: "",
  },
  {
    number: "03",
    name: "Real-Time System Monitoring Tool",
    type: "Full-stack application",
    period: "May 2025",
    description:
      "A monitoring application that collects system metrics and presents CPU and memory usage through a live dashboard.",
    details: [
      "Created a Node.js and Express backend to collect system metrics.",
      "Built a React dashboard with real-time charts.",
      "Stored metrics in MongoDB and deployed the backend on Google Cloud.",
    ],
    stack: ["Node.js", "Express", "React", "MongoDB", "Google Cloud"],
    github: "",
    demo: "",
  },
  {
    number: "04",
    name: "MarksCard WhatsApp Automation",
    type: "Automation workflow",
    period: "Jul 2025",
    description:
      "An automation workflow that reads recipient information from Excel and sends scheduled WhatsApp messages with customized attachments.",
    details: [
      "Used UiPath Studio to automate repetitive message dispatch.",
      "Read contact details and recipient data from Excel.",
      "Added flexible timing and recipient selection to the workflow.",
    ],
    stack: ["UiPath Studio", "Excel", "Workflow Automation"],
    github: "",
    demo: "",
  },
];

export const education = {
  institution: "Vivekananda College of Engineering and Technology",
  degree: "Bachelor of Engineering — Computer Science and Engineering",
  period: "2021 — 2025",
  score: "CGPA 8.59",
  location: "Puttur, Karnataka, India",
};

export const skills = [
  {
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "HTML5", "CSS3", "SQL"],
  },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Express.js", "REST APIs", "TypeORM"],
  },
  {
    group: "Frontend",
    items: ["React.js", "React Native"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    group: "Cloud & Tools",
    items: [
      "AWS EC2",
      "AWS S3",
      "Google Cloud",
      "Docker",
      "Git",
      "GitHub",
      "UiPath",
    ],
  },
];

export const showCurrentLearning =
  process.env.SHOW_CURRENT_LEARNING?.toLowerCase() === "true";

export const currentlyLearning = showCurrentLearning
  ? (process.env.CURRENTLY_LEARNING ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  : [];
