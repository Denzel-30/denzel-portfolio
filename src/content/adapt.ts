/** "How I adapt": copy from Denzel's page flow. */
export type Situation = { id: "deadline" | "users" | "workflow" | "ideas"; q: string; a: string };

export const situations: Situation[] = [
  { id: "deadline", q: "Tight deadline?", a: "I design the core flow first." },
  { id: "users", q: "No access to users?", a: "I talk to the people closest to them." },
  { id: "workflow", q: "Complex workflow?", a: "I break it down by user role." },
  { id: "ideas", q: "Too many ideas?", a: "I help you cut to what matters first." },
];
