import Image from "next/image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { STORY_HERO } from "@/components/our-story/content";

export function StoryHero() {
  return (
    <section className="bg-on-surface relative flex min-h-screen min-h-svh items-start overflow-hidden pt-28 pb-24 md:items-start md:pt-24 md:pb-24">
      <div className="absolute inset-x-0 top-[42%] bottom-0 md:inset-y-0 md:left-[30%]">
        <Image
          src={STORY_HERO.image}
          alt={STORY_HERO.alt}
          fill
          priority
          sizes="(min-width: 768px) 70vw, 100vw"
          className="object-cover object-[60%_center] md:object-[50%_center]"
        />
      </div>
      <div
        aria-hidden="true"
        className="from-on-surface/90 via-on-surface/55 to-on-surface/10 absolute inset-0 bg-gradient-to-r md:from-on-surface md:from-[30%] md:via-on-surface/55 md:via-[42%] md:to-on-surface/5 md:to-[70%]"
      />
      <div
        aria-hidden="true"
        className="from-on-surface absolute inset-x-0 top-[42%] h-28 bg-gradient-to-b to-transparent md:hidden"
      />
      <div
        aria-hidden="true"
        className="from-on-surface/70 absolute inset-x-0 top-0 h-40 bg-gradient-to-b to-transparent"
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
