import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StoryHero } from "@/components/our-story/story-hero";
import { StorySplit } from "@/components/our-story/story-split";
import { Vision } from "@/components/our-story/vision";
import { STORY_SECTIONS } from "@/components/our-story/content";

export const metadata: Metadata = {
  title: "Our Story | Lost Acres Vineyard + Mercato",
  description:
    "Meet Gabby & Joe, the family behind Lost Acres Vineyard + Mercato in North Granby, Connecticut, and the story of how a little flower farm grew into a vineyard and Mediterranean mercato.",
};

export default function OurStoryPage() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        <StoryHero />
        {STORY_SECTIONS.map((section) => (
          <StorySplit key={section.id} section={section} />
        ))}
        <Vision />
      </main>
      <SiteFooter />
    </>
  );
}
