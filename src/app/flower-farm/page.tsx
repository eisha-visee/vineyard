import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FlowerFarmHero } from "@/components/flower-farm/hero";
import { FlowerFarmWelcome } from "@/components/flower-farm/welcome";
import { PickYourOwn } from "@/components/flower-farm/experiences";
import { BloomSubscriptions } from "@/components/flower-farm/subscriptions";
import { PrivatePicking } from "@/components/flower-farm/private-picking";
import { BloomBucks } from "@/components/flower-farm/bloom-bucks";
import { FlowerFarmVisit } from "@/components/flower-farm/visit";
import { cms } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Flower Farm | Lost Acres Vineyard + Mercato",
  description:
    "Wander the flower fields at Lost Acres Flower Farm in North Granby, Connecticut. Discover seasonal Pick-Your-Own tulips and dahlias, bloom subscriptions and private picking.",
};

export default async function FlowerFarmPage() {
  const entries = await cms.getEntries("flowerOfferings");
  const published = entries.filter((entry) => entry.data.status === "published");
  const experiences = published.filter((entry) => entry.data.kind === "experience");
  const subscriptions = published.filter((entry) => entry.data.kind === "subscription");
  const privatePicking = published.find((entry) => entry.data.kind === "private");
  const bloomBucks = published.filter((entry) => entry.data.kind === "gift");

  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        <FlowerFarmHero />
        <FlowerFarmWelcome />
        <PickYourOwn offerings={experiences} />
        <BloomSubscriptions offerings={subscriptions} />
        {privatePicking && <PrivatePicking offering={privatePicking} />}
        <BloomBucks offerings={bloomBucks} />
        <FlowerFarmVisit />
      </main>
      <SiteFooter />
    </>
  );
}
