import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FramedImage } from "@/components/ui/framed-image";
import { STORY_SECTIONS } from "@/components/our-story/content";

type StorySectionData = (typeof STORY_SECTIONS)[number];

export function StorySplit({ section }: { section: StorySectionData }) {
  const imageFirst = section.imageSide === "left";
  const wide = section.image.aspect === "3/2";
  const cta = "cta" in section ? section.cta : undefined;

  return (
    <section
      id={section.id}
      className={`${section.background} py-16 md:py-24`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div
          className={`${wide ? "lg:col-span-6" : "lg:col-span-5"} ${
            imageFirst ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <FramedImage
            src={section.image.src}
            alt={section.image.alt}
            aspect={section.image.aspect}
            unoptimized={
              "unoptimized" in section.image
                ? section.image.unoptimized
                : undefined
            }
            mobileAspect={
              "mobileAspect" in section.image
                ? section.image.mobileAspect
                : undefined
            }
            imageClassName={
              "mobileAspect" in section.image
                ? "object-[50%_30%] md:object-center"
                : undefined
            }
            sizes={
              wide
                ? "(min-width: 1024px) 50vw, 100vw"
                : "(min-width: 1024px) 40vw, 100vw"
            }
            caption={
              <span className="flex items-center justify-between gap-2">
                <span className="font-body text-label-sm text-on-surface-variant font-bold uppercase">
                  {section.image.captionLeft}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {section.image.captionRight}
                </span>
              </span>
            }
          />
        </div>

        <div
          className={`flex flex-col items-start gap-6 ${
            wide ? "lg:col-span-6" : "lg:col-span-7"
          } ${imageFirst ? "lg:order-2" : "lg:order-1"}`}
        >
          <Eyebrow className={section.eyebrowClass}>{section.eyebrow}</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {section.id === "new-chapter" ? (
              <>
                <span className="block md:whitespace-nowrap">
                  {section.titleStart.trim()}
                </span>
                <em className="block italic">{section.titleEmphasis}</em>
              </>
            ) : (
              <>
                {section.titleStart}
                <em className="italic">{section.titleEmphasis}</em>
              </>
            )}
          </h2>
          <div className="flex max-w-prose flex-col gap-4">
            {section.paragraphs.map((text) => (
              <p
                key={text}
                className={`font-body text-body-lg text-pretty ${section.textClass}`}
              >
                {text}
              </p>
            ))}
          </div>
          {cta && (
            <div className="pt-2">
              <Button
                href={cta.href}
                variant={cta.variant}
                withArrow={cta.withArrow}
              >
                {cta.label}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
