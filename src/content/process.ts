/** The 8 steps of "How I design". [Brackets] are placeholders for Denzel's own words and artifacts. */
export const steps = [
  { title: "Discovery", artifact: "Kickoff notes or problem statement" },
  { title: "User research", artifact: "Research synthesis or interview map" },
  { title: "Project documentation", artifact: "Requirements doc or flow spec" },
  { title: "Wireframing", artifact: "Low-fidelity wireframes" },
  { title: "Interface and design system", artifact: "UI screens and components" },
  { title: "Prototyping and testing", artifact: "Clickable prototype or test findings" },
  { title: "Handoff", artifact: "Annotated specs for developers" },
  { title: "Launch", artifact: "Shipped product screenshot" },
].map((s) => ({ ...s, what: "[What I do here, in one or two lines]" }));
