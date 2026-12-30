import { AppWindow, FileText, Github, Linkedin } from "lucide-react";
import { portfolio } from "./portfolio";

// Change this value to use a different public resume URL on the contact page.
export const RESUME_URL = portfolio.resume;

export const connect = {
  name: portfolio.name,
  education: "M.S. Artificial Intelligence · Columbia University",
  focus: "AI Infrastructure · Software Engineering · Machine Learning",
  opportunity: "Open to Summer 2027 SWE & AI/ML internships",
  portrait: portfolio.portrait,
  email: portfolio.email,
  location: "New York, NY",
  cards: [
    { title: "Resume", href: RESUME_URL, icon: FileText, external: true, theme: "neutral" },
    { title: "LinkedIn", href: portfolio.links.linkedin, icon: Linkedin, external: true, theme: "linkedin" },
    { title: "GitHub", href: portfolio.links.github, icon: Github, external: true, theme: "github" },
    { title: "Portfolio", href: import.meta.env.BASE_URL, icon: AppWindow, external: false, theme: "neutral" },
  ],
};
