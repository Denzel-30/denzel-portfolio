/**
 * Selected work. Everything in [brackets] is a placeholder for Denzel's real content.
 * Plan: two product/app flows and one DTC purchase journey.
 */
export type Project = {
  slug: string;
  title: string;
  kind: string;
  tagline: string;
  tags: string[];
  concept?: boolean;
  year: string;
  problem: string;
  role: string;
  outcome: string;
  /** Full case study, shown in the side panel. */
  caseStudy: { heading: string; body: string }[];
};

const caseStudy = () => [
  { heading: "Summary", body: "[Two or three lines: what the product is, who it serves, what changed.]" },
  { heading: "Problem", body: "[What was broken or missing, and for whom.]" },
  { heading: "My role", body: "[Your title, team size, what you owned.]" },
  { heading: "Constraints", body: "[Time, tech, budget, access to users.]" },
  { heading: "Process", body: "[The steps you took, with one artifact each.]" },
  { heading: "Key decisions", body: "[Two or three choices and why you made them.]" },
  { heading: "Iterations", body: "[What you tried, what you learned, what changed.]" },
  { heading: "Result", body: "[Real outcomes only. No invented numbers.]" },
  { heading: "What I'd change", body: "[One honest reflection.]" },
  { heading: "Where AI helped, where I decided", body: "[Where AI sped things up, and the calls you made yourself.]" },
];

export const projects: Project[] = [
  {
    slug: "project-a",
    title: "[Project A]",
    kind: "Product flow",
    tagline: "[One-line summary of the project]",
    tags: ["[Industry]", "[Platform]"],
    year: "[Year]",
    problem: "[The problem in one line]",
    role: "[Your role]",
    outcome: "[The outcome in one line]",
    caseStudy: caseStudy(),
  },
  {
    slug: "project-b",
    title: "[Project B]",
    kind: "App flow",
    tagline: "[One-line summary of the project]",
    tags: ["[Industry]", "[Platform]"],
    year: "[Year]",
    problem: "[The problem in one line]",
    role: "[Your role]",
    outcome: "[The outcome in one line]",
    caseStudy: caseStudy(),
  },
  {
    slug: "project-c",
    title: "[Project C]",
    kind: "DTC purchase journey",
    tagline: "[One-line summary of the project]",
    tags: ["[Industry]", "[Platform]"],
    year: "[Year]",
    problem: "[The problem in one line]",
    role: "[Your role]",
    outcome: "[The outcome in one line]",
    caseStudy: caseStudy(),
  },
];
