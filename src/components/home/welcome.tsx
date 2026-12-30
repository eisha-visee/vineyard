import { Eyebrow } from "@/components/ui/eyebrow";

export function Welcome() {
  return (
    <section
      id="welcome"
      className="bg-surface-container border-outline-variant border-y py-16 md:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <Eyebrow>Welcome to Lost Acres</Eyebrow>
        <h2 className="font-display text-display-lg-mobile md:text-[clamp(1.5rem,4.2vw,3.5rem)] md:whitespace-nowrap text-on-surface text-balance">
          A place to <em className="italic">wander.</em> To{" "}
          <em className="italic">gather.</em> To <em className="italic">savor.</em>{" "}
          To <em className="italic">linger.</em>
        </h2>
        <div className="flex max-w-prose flex-col gap-4">
          <p className="font-body text-body-lg text-on-surface-sage text-pretty">
            Discover a little taste of the Mediterranean in the rolling hills of
            North Granby, Connecticut. Enjoy a glass of wine, explore our curated
            market of specialty foods and provisions, or spend an afternoon
            picking your own seasonal blooms.
          </p>
          <p className="font-body text-body-lg text-on-surface-sage text-pretty">
            Rooted in family, heritage and a love for life&apos;s simple
            pleasures, Lost Acres Vineyard + Mercato is a destination to
            experience in every season.
          </p>
        </div>
      </div>
    </section>
  );
}
