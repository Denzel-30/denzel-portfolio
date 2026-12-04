import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/Nav";
import { Process } from "@/components/process/Process";
import { Work } from "@/components/work/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Process />
        {/* Next: How I adapt, How I use AI, About, Contact. */}
        <div className="h-[60vh]" />
      </main>
    </>
  );
}
