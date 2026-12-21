import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { STORY_VISION } from "@/components/our-story/content";

export function Vision() {
  return (
    <section
      id="our-vision"
      className="relative isolate overflow-hidden bg-primary py-16 text-on-primary md:py-24"
    >
      <Image
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9031a-0Pp2SJwfCaCfGaAOk6JlRmtPTYbn9l.jpg"
        alt=""
        fill
        sizes="100vw"
        unoptimized
        aria-hidden="true"
        className="object-cover object-[center_55%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-primary/80"
      />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 text-center md:px-8">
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
