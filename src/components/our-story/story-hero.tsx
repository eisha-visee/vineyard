import Image from "next/image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { STORY_HERO } from "@/components/our-story/content";

export function StoryHero() {
  return (
    <section className="bg-on-surface relative flex min-h-screen min-h-svh items-start overflow-hidden pt-28 pb-24 md:pt-24">
      <Image
        src={STORY_HERO.image}
        alt={STORY_HERO.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="bg-on-surface/30 absolute inset-0" />
      <div
        aria-hidden="true"
        className="from-on-surface/60 absolute inset-x-0 top-0 h-40 bg-gradient-to-b to-transparent"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex max-w-2xl flex-col items-start gap-6">
          <Eyebrow className="text-primary-container">{STORY_HERO.eyebrow}</Eyebrow>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-surface text-balance">
            {STORY_HERO.titleStart}
            <em className="italic">{STORY_HERO.titleEmphasis}</em>
          </h1>
          <p className="font-display text-headline-md text-primary-container text-pretty">
            {STORY_HERO.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
