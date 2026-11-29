import { useState } from "react";
import {
  AppWindow,
  BrainCircuit,
  CalendarDays,
  Cloud,
  CodeXml,
  Eye,
  ListChecks,
  Printer,
  Search,
  Sparkles,
  Stethoscope,
  Workflow,
} from "lucide-react";
import type { PreviewKind } from "../../../../shared/work";

const workflows = [
  {
    label: "Products",
    icon: AppWindow,
    title: "Product engineering",
    description: "From interface design to software people can use.",
    steps: [
      { icon: AppWindow, title: "Design", detail: "Interface" },
      { icon: CodeXml, title: "Build", detail: "Web & mobile" },
      { icon: Cloud, title: "Launch", detail: "Deployment" },
    ],
  },
  {
    label: "AI",
    icon: BrainCircuit,
    title: "Applied intelligence",
    description: "Turn information into a useful answer or action.",
    steps: [
      { icon: Search, title: "Retrieve", detail: "Source data" },
      { icon: BrainCircuit, title: "Analyze", detail: "AI model" },
      { icon: Sparkles, title: "Respond", detail: "Useful results" },
    ],
  },
  {
    label: "Cloud",
    icon: Cloud,
    title: "Cloud architecture",
    description: "Connect applications, services and infrastructure.",
    steps: [
      { icon: AppWindow, title: "Connect", detail: "Applications" },
      { icon: Workflow, title: "Integrate", detail: "Backend APIs" },
      { icon: Cloud, title: "Deploy", detail: "Cloud services" },
    ],
  },
];

export function HeroVisual() {
  const [active, setActive] = useState(0);
  const workflow = workflows[active];

  return (
    <div className="hero-visual">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-frame">
        <div className="hero-frame-header">
          <div className="hero-workspace">
            <img src="/brand.svg" width="24" height="24" alt="" />
            <span>Janelix Workspace</span>
          </div>
          <span className="demo-label">Interactive preview</span>
        </div>
        <div className="hero-stage" id="hero-workflow" aria-live="polite">
          <div className="hero-stage-copy">
            <h2>{workflow.title}</h2>
            <p>{workflow.description}</p>
          </div>
          <ol className="hero-flow" key={workflow.label}>
            {workflow.steps.map(({ icon: Icon, title, detail }) => (
              <li key={title}>
                <span className="hero-flow-icon">
                  <Icon aria-hidden="true" />
                </span>
                <strong>{title}</strong>
                <small>{detail}</small>
              </li>
            ))}
          </ol>
        </div>
        <div
          className="hero-controls"
          role="group"
          aria-label="Choose a workflow preview"
        >
          {workflows.map(({ icon: Icon, label }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={index === active}
              aria-controls="hero-workflow"
              onClick={() => setActive(index)}
            >
              <Icon aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const previewIcons = {
  quiz: Sparkles,
  clinic: CalendarDays,
  vision: Eye,
  mobile: Stethoscope,
  print: Printer,
  workspace: AppWindow,
  document: Search,
};
const previewViews = {
  quiz: [
    "Quiz builder",
    "Choose a topic",
    "Review questions",
    "Start practicing",
  ],
  clinic: [
    "Appointment calendar",
    "Provider availability",
    "Appointment requests",
    "Upcoming visits",
  ],
  vision: [
    "Image review",
    "Load sample image",
    "Image preprocessing",
    "Review regions",
  ],
  mobile: [
    "Find care nearby",
    "Search specialists",
    "Browse hospitals",
    "Explore by location",
  ],
  print: [
    "Print workspace",
    "Receive document",
    "Prepare print job",
    "Print document",
  ],
  workspace: ["Workspace", "Overview", "Resources", "Recent activity"],
  document: [
    "Resource library",
    "Search resources",
    "Browse topics",
    "Related materials",
  ],
};

export function WorkIcon({ kind }: { kind: PreviewKind }) {
  const Icon = previewIcons[kind];
  return <Icon aria-hidden="true" />;
}

export function WorkPreview({
  kind,
  title,
}: {
  kind: PreviewKind;
  title: string;
}) {
  const [heading, ...items] = previewViews[kind];
  return (
    <div
      className={"work-preview preview-" + kind}
      role="img"
      aria-label={title + " interface mockup showing " + heading.toLowerCase()}
    >
      <div className="preview-orbit" />
      <div className="preview-window" aria-hidden="true">
        <div className="window-bar">
          <i />
          <i />
          <i />
          <span>{title}</span>
        </div>
        <div className="preview-inner">
          <div className="preview-heading">
            <WorkIcon kind={kind} />
            <div>
              <small>WORKSPACE</small>
              <strong>{heading}</strong>
            </div>
          </div>
          {kind === "vision" && (
            <div className="eye-scan">
              <Eye />
            </div>
          )}
          {kind === "clinic" && (
            <div className="calendar-preview">
              {Array.from({ length: 14 }, (_, index) => (
                <i key={index}>{index + 1}</i>
              ))}
            </div>
          )}
          {items.map(item => (
            <div className="preview-line" key={item}>
              <ListChecks />
              <span>{item}</span>
              <i />
            </div>
          ))}
        </div>
      </div>
      <span className="mockup-label">Interface mockup</span>
    </div>
  );
}
