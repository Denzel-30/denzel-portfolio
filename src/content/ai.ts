/** "How I use AI": copy from Denzel's page flow. */
export type AiUse = { id: "notes" | "edges" | "call"; tab: string; q: string; ai: string; me: string };

export const aiUses: AiUse[] = [
  { id: "notes", tab: "Sorting", q: "Messy notes?", ai: "AI helps me sort them.", me: "I decide what matters." },
  { id: "edges", tab: "Edge cases", q: "Edge cases?", ai: "AI helps me list them", me: "before developers find them." },
  { id: "call", tab: "Final call", q: "Final call?", ai: "", me: "Always mine." },
];
