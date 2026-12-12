import { Hero } from "@/components/hero/Hero";
import { LazyBelowFold } from "@/components/LazyBelowFold";
import { Nav } from "@/components/Nav";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LazyBelowFold />
      </main>
    </>
  );
}
