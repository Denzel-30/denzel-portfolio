import { HeroContent } from "./HeroContent";
import { LensHero } from "./LensHero";

export function Hero() {
  return <LensHero base={<HeroContent />} magnified={<HeroContent lens />} />;
}
