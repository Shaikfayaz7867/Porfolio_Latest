export type Project = {
  title: string;
  description: string;
  features: string;
  tech: string[];
  live?: string;
  github?: string;
};

export const skills: string[] = [
  "ReactJS",
  "TypeScript",
  "NodeJS",
  "ExpressJS",
  "MongoDB",
  "Tailwind CSS",
  "Rest API's",
  "Vercel",
];

export const projects: Project[] = [
  {
    title: "Bill-Splitter",
    description: "A full-stack web application for splitting bills and expenses among groups of people. Perfect for roommates, trips, and events!",
    features: "Create and manage expense groups, Add edit and delete expenses, Split expenses equally or unevenly among group members, Track balances and view who owes whom, Send email notifications for payments and balance summaries, Manage settlements and mark them as completed",
    tech: ["React with Vite", "TailwindCSS", "NodeJS", "ExpressJS", "MongoDB", "Rest API's", "Vercel", "Nodemailer"],
    live: "http://fayazbillsplitter.netlify.app/",
    github: "https://github.com/Shaikfayaz7867/Bill-Splitter",
  },
];
