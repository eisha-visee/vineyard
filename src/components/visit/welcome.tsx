export function VisitWelcome() {
  return (
    <section className="bg-surface-container border-outline-variant border-y py-16 md:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
          However you spend your day, <em className="italic">spend a little of it</em> with us.
        </h2>
        <div className="font-body text-body-lg text-on-surface-sage flex max-w-prose flex-col gap-4 text-pretty">
          <p>
            Stop in for a glass of wine, discover something delicious in the Mercato, or spend an afternoon wandering through our seasonal fields of blooms.
          </p>
          <p>
            Whether you&apos;re visiting from just down the road or discovering our little corner of Connecticut for the first time, we&apos;re so happy to welcome you.
          </p>
        </div>
      </div>
    </section>
  );
}
