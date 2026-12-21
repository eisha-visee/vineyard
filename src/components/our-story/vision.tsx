import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { STORY_VISION } from "@/components/our-story/content";

export function Vision() {
  return (
    <section
      id="our-vision"
      className="bg-primary text-on-primary py-16 md:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <Eyebrow className="text-primary-container">{STORY_VISION.eyebrow}</Eyebrow>
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
          {STORY_VISION.titleStart}
          <em className="italic">{STORY_VISION.titleEmphasis}</em>
          {STORY_VISION.titleEnd}
        </h2>
        <div className="flex max-w-prose flex-col gap-4">
          {STORY_VISION.paragraphs.map((text) => (
            <p
              key={text}
              className="font-body text-body-lg text-primary-container text-pretty"
            >
              {text}
            </p>
          ))}
        </div>
        <p className="font-display text-headline-md text-on-primary pt-1 italic">
          {STORY_VISION.signoff}
        </p>
        <div className="pt-2">
          <Button href={STORY_VISION.cta.href} variant="light">
            {STORY_VISION.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
