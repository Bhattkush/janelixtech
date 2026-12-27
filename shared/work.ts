export type PreviewKind =
  | "quiz"
  | "clinic"
  | "vision"
  | "mobile"
  | "print"
  | "workspace"
  | "document";

export interface Work {
  slug: string;
  title: string;
  kind: PreviewKind;
  category: string;
  status: string;
  attribution: string;
  summary: string;
  problem: string;
  solution: string;
  implementation: string;
  features: string[];
  stack: string[];
  website?: string;
}

const quiz: Work = {
  slug: "quizcraft-ai",
  title: "QuizCraft AI",
  kind: "quiz",
  category: "AI & Machine Learning",
  status: "Web app",
  attribution: "Janelix app showcase",
  summary:
    "An AI learning tool that turns a topic into quizzes for practice and review.",
  problem:
    "Writing practice questions from scratch takes time away from teaching and studying.",
  solution:
    "Generate a question set from a topic and work through it at your own pace.",
  implementation:
    "The workflow separates topic entry, question generation and practice. The preview illustrates the experience with sample content.",
  features: ["Topic-based generation", "Question sets", "Practice and review"],
  stack: ["Base44", "AI-assisted generation", "Web application"],
  website: "https://quizcraftai.base44.app/",
};

const nearcares: Work = {
  slug: "nearcares",
  title: "NearCares",
  kind: "mobile",
  category: "Mobile Applications",
  status: "App showcase",
  attribution: "Janelix app showcase",
  summary:
    "A healthcare navigation experience for finding specialists and nearby hospitals.",
  problem:
    "Finding the right kind of care can mean searching across several sources.",
  solution:
    "Bring specialist and hospital discovery together in a mobile-friendly experience.",
  implementation:
    "The interface centers on specialties and nearby care. The preview uses sample categories.",
  features: [
    "Specialist discovery",
    "Hospital discovery",
    "Mobile-friendly browsing",
  ],
  stack: ["Web application", "Location-based discovery"],
  website: "https://near-cares.vercel.app/",
};

export const products: Work[] = [
  { ...quiz, category: "AI Products" },
  { ...nearcares, category: "Industry Software" },
];

export const projects: Work[] = [
  {
    slug: "printsetu",
    title: "PrintSetu",
    kind: "print",
    category: "Web Applications",
    status: "Web app",
    attribution: "Print-shop software project",
    summary:
      "A web app that makes everyday document printing easier for Xerox and print shops.",
    problem:
      "At a busy print counter, getting each customer’s documents ready to print takes time and attention.",
    solution:
      "Give shop operators a straightforward online workflow for moving from a customer’s document to a print-ready job.",
    implementation:
      "PrintSetu focuses on the steps a shop operator works through at the counter. The interface mockup illustrates a typical print job.",
    features: [
      "Document printing",
      "Print job preparation",
      "Shop counter workflow",
    ],
    stack: [],
    website: "https://printsetu.xyz/",
  },
  {
    slug: "eye-cancer-detection",
    title: "Eye Cancer Detection",
    kind: "vision",
    category: "AI & Machine Learning",
    status: "Research project",
    attribution: "Research showcase",
    summary:
      "A computer vision research project exploring how eye images can be analyzed for potential abnormalities.",
    problem:
      "Eye image review requires specialized interpretation, and input images can vary in quality.",
    solution:
      "Explore an image-processing workflow that surfaces regions for expert review.",
    implementation:
      "Python and OpenCV support image processing. Consistent preprocessing and meaningful evaluation are central challenges.",
    features: [
      "Image input workflow",
      "Computer vision analysis",
      "Expert review context",
    ],
    stack: ["Python", "OpenCV", "Deep learning"],
  },
  quiz,
  {
    slug: "doctor-appointment-system",
    title: "Doctor Appointment System",
    kind: "clinic",
    category: "Web Applications",
    status: "Project showcase",
    attribution: "Scheduling system project",
    summary:
      "A scheduling platform that brings patients, doctors and appointment operations into one workflow.",
    problem:
      "Appointments are harder to coordinate when availability and booking information live in different places.",
    solution:
      "Organize provider availability, requests and schedules in a shared interface.",
    implementation:
      "Scheduling requires a consistent representation of available and reserved slots. The existing project notes also describe authentication and payment workflows.",
    features: [
      "Appointment scheduling",
      "Doctor availability",
      "Patient and clinic workflows",
    ],
    stack: ["Web application", "Authentication", "Payment workflows"],
  },
  nearcares,
  {
    slug: "e-learning-platform",
    title: "E-Learning Platform",
    kind: "workspace",
    category: "Web Applications",
    status: "Project showcase",
    attribution: "Education project",
    summary: "An environment for courses, resources and student progress.",
    problem: "Students need a central place to see lessons and progress.",
    solution: "Organize course material and progress in a learning dashboard.",
    implementation: "Authentication supports access to learner-specific views.",
    features: ["Course resources", "Progress tracking"],
    stack: ["React", "Authentication"],
  },
  {
    slug: "doc-chatbot",
    title: "Doc Chatbot",
    kind: "document",
    category: "AI & Machine Learning",
    status: "Project showcase",
    attribution: "Document intelligence project",
    summary:
      "A conversational interface for retrieving information from documents.",
    problem: "Relevant information can be difficult to find in long documents.",
    solution: "Use natural language questions to retrieve related passages.",
    implementation:
      "The project pairs a language model with document search and retrieval.",
    features: ["Natural language questions", "Document search"],
    stack: ["LLM", "RAG", "Search"],
  },
  {
    slug: "nmediasoft-website",
    title: "NMediaSoft Website",
    kind: "workspace",
    category: "Web Applications",
    status: "Project showcase",
    attribution: "Website project",
    summary:
      "A website designed to present a technology company’s services clearly.",
    problem:
      "Visitors need to understand the services and find the right contact path.",
    solution: "Build a responsive site with a clear content hierarchy.",
    implementation:
      "React and a content management workflow support structured service content.",
    features: ["Service presentation", "Responsive layouts"],
    stack: ["React", "CMS"],
  },
  {
    slug: "codemap",
    title: "CodeMap",
    kind: "document",
    category: "Web Applications",
    status: "Project showcase",
    attribution: "Developer education project",
    summary: "A way to explore programming concepts and related resources.",
    problem: "Programming resources can be scattered across sources.",
    solution: "Make concepts and supporting resources searchable.",
    implementation:
      "The interface groups concepts with related materials for browsing.",
    features: ["Concept exploration", "Resource search"],
    stack: [],
  },
];
