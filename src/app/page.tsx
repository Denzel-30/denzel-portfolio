import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/Nav";
import { Work } from "@/components/work/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        {/* Next: How I design, How I adapt, How I use AI, About, Contact. */}
        <div id="process" className="h-[60vh]" />
      </main>
    </>
  );
}
