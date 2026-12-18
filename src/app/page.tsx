import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/home/hero";
import { Welcome } from "@/components/home/welcome";
import { Explore } from "@/components/home/explore";
import { OurStory } from "@/components/home/our-story";
import { InSeason } from "@/components/home/in-season";
import { PlanYourVisit } from "@/components/home/plan-your-visit";
import { Newsletter } from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        <Hero />
        <Welcome />
        <Explore />
        <OurStory />
        <InSeason />
        <PlanYourVisit />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  );
}
