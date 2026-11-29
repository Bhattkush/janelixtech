import {
  AppWindow,
  Smartphone,
  BrainCircuit,
  CodeXml,
  Workflow,
  PanelsTopLeft,
  Cable,
  Cloud,
} from "lucide-react";

export const services = [
  {
    slug: "website-development",
    title: "Website Development",
    icon: AppWindow,
    description:
      "Responsive websites and web applications built around the work people need to do.",
    capabilities: [
      "Marketing sites",
      "Web applications",
      "Accessible interfaces",
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Application Development",
    icon: Smartphone,
    description:
      "Mobile experiences with clear navigation and dependable backend integration.",
    capabilities: ["Cross-platform apps", "Mobile-first UX", "API integration"],
  },
  {
    slug: "ai",
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    description:
      "Applied AI for search, document intelligence, prediction and computer vision.",
    capabilities: ["AI assistants", "Computer vision", "Retrieval"],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    icon: CodeXml,
    description:
      "Business platforms built around your data, teams and daily operations.",
    capabilities: ["SaaS development", "Dashboards", "Business systems"],
  },
  {
    slug: "automation",
    title: "Business Process Automation",
    icon: Workflow,
    description:
      "Connect repetitive steps into dependable workflows that give teams time back.",
    capabilities: [
      "Workflow orchestration",
      "System integration",
      "Task automation",
    ],
  },
  {
    slug: "design",
    title: "UI/UX Design",
    icon: PanelsTopLeft,
    description:
      "Turn user journeys into interfaces people can use with confidence.",
    capabilities: ["Prototyping", "Design systems", "Responsive UI"],
  },
  {
    slug: "apis",
    title: "API Development & Integration",
    icon: Cable,
    description:
      "Connect products and services through clear, dependable interfaces.",
    capabilities: ["REST APIs", "Webhooks", "Third-party integrations"],
  },
  {
    slug: "cloud",
    title: "Cloud & Backend Development",
    icon: Cloud,
    description:
      "Build the services, data flows and infrastructure behind your application.",
    capabilities: ["Backend services", "Deployment", "Data architecture"],
  },
];
