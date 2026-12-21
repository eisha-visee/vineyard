import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { VineyardHero } from "@/components/vineyard-mercato/hero";
import { VineyardSection } from "@/components/vineyard-mercato/vineyard-section";
import { MercatoSection } from "@/components/vineyard-mercato/mercato-section";
import { FoodAndWine } from "@/components/vineyard-mercato/food-and-wine";
import { FlowerFarm } from "@/components/vineyard-mercato/flower-farm";
import { VisitSection } from "@/components/vineyard-mercato/visit-section";

export const metadata: Metadata = {
  title: "Vineyard + Mercato | Lost Acres Vineyard + Mercato",
  description:
    "Discover estate wines, Mediterranean provisions and the simple pleasure of time together at Lost Acres Vineyard + Mercato in North Granby, Connecticut.",
};

export default function VineyardMercatoPage() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        <VineyardHero />
        <VineyardSection />
        <MercatoSection />
        <FoodAndWine />
        <FlowerFarm />
        <VisitSection />
      </main>
      <SiteFooter />
    </>
  );
}
