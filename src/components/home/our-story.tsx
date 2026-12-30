import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FramedImage } from "@/components/ui/framed-image";

export function OurStory() {
  return (
    <section
      id="our-story"
      className="bg-surface-container border-outline-variant border-y py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <FramedImage
            src="/images/home/our-story-owners.jpg"
            alt="Gabby and Joe standing beside the Blooms of Lost Acres Pick-Your-Own Flower Farm sign"
            aspect="3/2"
            sizes="(min-width: 1024px) 40vw, 100vw"
            caption={
              <span className="flex items-center justify-between gap-2">
                <span className="font-body text-label-sm text-on-surface-variant font-bold uppercase">
                  Gabby & Joe at Blooms of Lost Acres
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  North Granby, CT
                </span>
              </span>
            }
          />
        </div>

        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <Eyebrow>The Family Behind Lost Acres</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            The dream was never <em className="italic">just the blooms.</em>
          </h2>
          <div className="flex max-w-prose flex-col gap-4">
            <p className="font-body text-body-lg text-on-surface-sage text-pretty">
              What began as a little flower farm has grown into something so much
              more.
            </p>
            <p className="font-body text-body-lg text-on-surface-sage text-pretty">
              Inspired by our Italian and Greek heritage, our love of gathering
              around a table and the community we&apos;ve come to call home,
              we&apos;re bringing two of our greatest passions together at Lost
              Acres Vineyard + Mercato.
            </p>
            <p className="font-body text-body-lg text-on-surface-sage text-pretty">
              We&apos;re Gabby and Joe, and we&apos;re so happy you&apos;re here.
            </p>
          </div>
          <div className="pt-2">
            <Button href="/our-story" variant="outline">
              Get to Know Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
