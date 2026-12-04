import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/Nav";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        {/* Next sections land here one at a time: Work, How I design, How I adapt, How I use AI, About, Contact. */}
        <section id="work" aria-label="Work (coming next)" className="mx-auto min-h-[60vh] max-w-page px-6 py-24 text-text-subtle md:px-12">
          [Work section: next step]
        </section>
      </main>
    </>
  );
}
