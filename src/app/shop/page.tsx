import type { Metadata } from "next";
import { Content } from "v0-cms/react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShopClosing } from "@/components/shop/shop-closing";
import { ShopHero } from "@/components/shop/shop-hero";
import { ShopOfferings } from "@/components/shop/shop-offerings";
import { ShopProductGrid } from "@/components/shop/shop-product-grid";
import type { ShopProduct } from "@/components/shop/shop-types";
import { cms } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Shop | Lost Acres Vineyard + Mercato",
  description:
    "Bring Lost Acres home with seasonal flower subscriptions, Bloom Bucks and locally grown bunches from our North Granby farm.",
};

export default async function ShopPage() {
  const entries = await cms.getEntries("shopProducts");
  const products = entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => a.data.sortOrder - b.data.sortOrder) as ShopProduct[];

  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        <ShopHero />
        <ShopOfferings />
        <ShopProductGrid
          products={products}
          descriptions={products.map((product) => (
            <Content key={product.slug} markdown={product.body} />
          ))}
        />
        <ShopClosing />
      </main>
      <SiteFooter />
    </>
  );
}
