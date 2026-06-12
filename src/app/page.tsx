import { HeroSection } from "@/components/home/HeroSection";
import { OriginSection } from "@/components/home/OriginSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SkillsSection } from "@/components/home/SkillsSection";
import { NextBuildSection } from "@/components/home/NextBuildSection";
import { ContactSection } from "@/components/home/ContactSection";
import { SectionBridge } from "@/components/ui/SectionBridge";
import { ChapterRail } from "@/components/ui/ChapterRail";

export default function Home() {
  return (
    <>
      <ChapterRail />
      <HeroSection />
      <SectionBridge phrase="it started with a screwdriver" />
      <OriginSection />
      <SectionBridge phrase="the curiosity turned into things you can click" />
      <FeaturedProjects />
      <SectionBridge phrase="every project left a tool behind" />
      <SkillsSection />
      <SectionBridge phrase="stack it all up, and a pattern appears" />
      <NextBuildSection />
      <SectionBridge phrase="the answer starts with a hello" />
      <ContactSection />
    </>
  );
}
