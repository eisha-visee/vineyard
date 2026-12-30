import { Eyebrow } from "@/components/ui/eyebrow";

export function Welcome() {
  return (
    <section
      id="welcome"
      className="bg-surface-container border-outline-variant border-y py-20 md:py-32"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 text-center md:gap-10 md:px-8">
        <Eyebrow className="text-secondary !text-lg !leading-7 md:!text-[1.375rem] md:!leading-8">
          Welcome to Lost Acres
        </Eyebrow>
        <h2 className="font-display text-display-lg-mobile leading-[1.25] md:text-[clamp(1.5rem,4.2vw,3.5rem)] md:leading-[1.2] md:whitespace-nowrap text-on-surface text-balance">
          A place to <em className="italic">wander.</em> To{" "}
          <em className="italic">gather.</em> To <em className="italic">savor.</em>{" "}
          To <em className="italic">linger.</em>
        </h2>
        <div className="flex w-full max-w-5xl flex-col gap-6 md:gap-8">
          <p className="font-body text-body-lg leading-8 text-on-surface-sage text-pretty md:text-xl md:leading-9">
            Discover a little taste of the Mediterranean in the rolling hills of
            North Granby, Connecticut. Enjoy a glass of wine, explore our curated
            market of specialty foods and provisions, or spend an afternoon
            picking your own seasonal blooms.
          </p>
          <p className="font-body text-body-lg leading-8 text-on-surface-sage text-pretty md:text-xl md:leading-9">
            Rooted in family, heritage and a love for life&apos;s simple
            pleasures, Lost Acres Vineyard + Mercato is a destination to
            experience in every season.
          </p>
        </div>
      </div>
    </section>
  );
}
