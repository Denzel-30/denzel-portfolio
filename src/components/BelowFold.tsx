"use client";

import { About } from "./about/About";
import { AiUse } from "./ai/AiUse";
import { Adapt } from "./adapt/Adapt";
import { Contact } from "./contact/Contact";
import { Process } from "./process/Process";
import { Work } from "./work/Work";

/**
 * Every section under the hero, in page order. Loaded as one separate chunk
 * (see LazyBelowFold) so GSAP and the scroll sequences download after the
 * first screen, not alongside the hero photo. Kept as one chunk so the
 * ScrollTriggers are still created top to bottom.
 */
export function BelowFold() {
  return (
    <>
      <Work />
      <Process />
      <Adapt />
      <AiUse />
      <About />
      <Contact />
    </>
  );
}
