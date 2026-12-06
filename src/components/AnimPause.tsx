"use client";

import { useEffect } from "react";

/**
 * Looping artwork animations only run while their artwork is on screen.
 * Anything marked [data-anim] gets .anim-off (which pauses every CSS
 * animation inside it) while it is out of view. Saves a lot of work on phones.
 */
export function AnimPause() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("anim-off", !e.isIntersecting)),
      { rootMargin: "100px 0px" },
    );
    document.querySelectorAll("[data-anim]").forEach((el) => {
      el.classList.add("anim-off");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
