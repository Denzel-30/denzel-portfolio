/**
 * Selected work. Everything in [brackets] is a placeholder for Denzel's real content.
 * Plan: two product/app flows and one DTC purchase journey.
 */
export type Project = {
  slug: string;
  title: string;
  kind: string;
  tags: string[];
  concept?: boolean;
  problem: string;
  role: string;
  outcome: string;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "project-a",
    title: "[Project A]",
    kind: "Product flow",
    tags: ["[Industry]", "[Platform]"],
    problem: "[The problem in one line]",
    role: "[Your role]",
    outcome: "[The outcome in one line]",
    year: "[Year]",
  },
  {
    slug: "project-b",
    title: "[Project B]",
    kind: "App flow",
    tags: ["[Industry]", "[Platform]"],
    problem: "[The problem in one line]",
    role: "[Your role]",
    outcome: "[The outcome in one line]",
    year: "[Year]",
  },
  {
    slug: "project-c",
    title: "[Project C]",
    kind: "DTC purchase journey",
    tags: ["[Industry]", "[Platform]"],
    problem: "[The problem in one line]",
    role: "[Your role]",
    outcome: "[The outcome in one line]",
    year: "[Year]",
  },
];
