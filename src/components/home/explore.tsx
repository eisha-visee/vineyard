import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FramedImage } from "@/components/ui/framed-image";

type ExperienceProps = {
  id: string;
  image: string;
  alt: string;
  imageClassName?: string;
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  children: ReactNode;
  cta: ReactNode;
};

function Experience({
  id,
  image,
  alt,
  imageClassName,
  eyebrow,
  eyebrowClass,
  title,
  children,
  cta,
}: ExperienceProps) {
  return (
    <article id={id} className="flex flex-col justify-between gap-6">
      <div className="flex flex-col gap-6">
        <FramedImage
          src={image}
          alt={alt}
          imageClassName={imageClassName}
        />
        <div className="flex flex-col gap-2">
          <Eyebrow size="small" className={eyebrowClass}>{eyebrow}</Eyebrow>
          <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {title}
          </h3>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            {children}
          </p>
        </div>
      </div>
      <div className="pt-2">{cta}</div>
    </article>
  );
}

export function Explore() {
  return (
    <section id="explore" className="bg-surface py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="border-outline-variant flex flex-col justify-between gap-4 border-b pb-6 md:flex-row md:items-end">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Two experiences. <em className="italic">One destination.</em>
          </h2>
          <Eyebrow size="small" className="text-on-surface-variant">Explore Lost Acres</Eyebrow>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-2">
          <Experience
            id="vineyard-mercato"
            image="/images/home/vineyard-owners.jpg"
            alt="A couple sharing wine among the autumn vineyard rows at Lost Acres"
            imageClassName="object-[center_32%]"
            eyebrow="Sip, shop & savor."
            eyebrowClass="text-secondary"
            title="Vineyard + Mercato"
            cta={
              <Button href="/vineyard-mercato">
                Explore Vineyard + Mercato
              </Button>
            }
          >
            Discover our wines, enjoy a tasting and explore our
            Mediterranean-inspired Mercato, featuring a thoughtfully curated
            selection of specialty foods, artisan goods and provisions. Stay for a
            glass, gather with friends or take a little taste of Lost Acres home
            with you.
          </Experience>

          <Experience
            id="flower-farm"
            image="/images/home/flower-farm-overview.png"
            alt="Wide springtime view of colorful flower beds, vineyard rows, and visitors at Lost Acres Flower Farm"
            eyebrow="A little Blooms Therapy."
            eyebrowClass="text-secondary"
            title="Flower Farm"
            cta={
              <Button href="/flower-farm" variant="secondary" withArrow>
                Explore the Flower Farm
              </Button>
            }
          >
            Experience the beauty of locally grown, seasonal blooms through our
            Pick-Your-Own tulip and dahlia seasons, bloom subscriptions and
            private picking experiences. From the first tulips of spring to the
            last dahlias of fall, there&apos;s always something beautiful to look
            forward to.
          </Experience>
        </div>
      </div>
    </section>
  );
}
