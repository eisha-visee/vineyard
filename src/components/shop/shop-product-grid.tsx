"use client";

import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import { ShoppingBag } from "lucide-react";
import type { ShopProduct } from "@/components/shop/shop-types";
import { Eyebrow } from "@/components/ui/eyebrow";

const filters = [
  { id: "all", label: "All offerings" },
  { id: "subscriptions", label: "Subscriptions" },
  { id: "bloom-bucks", label: "Bloom Bucks" },
  { id: "bunches", label: "Seasonal bunches" },
] as const;

export function ShopProductGrid({
  products,
  descriptions,
}: {
  products: ShopProduct[];
  descriptions: ReactNode[];
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [bagCount, setBagCount] = useState(0);
  const visibleProducts = useMemo(
    () => products.filter((product) => filter === "all" || product.data.category === filter),
    [filter, products],
  );

  return (
    <section id="featured-products" className="bg-surface py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:gap-12 md:px-8">
        <div className="flex flex-col gap-6 border-b border-outline-variant pb-8 lg:items-stretch">
          <div className="flex max-w-xl flex-col items-start gap-4">
            <Eyebrow className="text-secondary">A few of our favorites</Eyebrow>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Beautiful things for <em className="italic">beautiful moments.</em>
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" className="flex max-w-full flex-nowrap items-center gap-2 overflow-x-auto pb-1" aria-label="Filter products">
              {filters.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(item.id)}
                    className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 font-body text-label-sm font-bold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      active
                        ? "border-primary bg-primary text-on-primary"
                        : "border-outline-variant bg-surface text-on-surface hover:border-primary"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="text-on-surface-variant inline-flex items-center gap-2 font-body text-label-sm font-bold uppercase tracking-wider" aria-live="polite">
              <ShoppingBag aria-hidden="true" className="size-4 text-primary" />
              Bag ({bagCount})
            </div>
          </div>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {visibleProducts.map((product) => (
              <article key={product.slug} className="bg-surface-mat border-outline-variant flex h-full flex-col justify-between gap-6 border p-5 md:p-6">
                <div className="flex flex-col gap-6">
                  {product.data.image && (
                    <div className="bg-surface-container relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={product.data.image}
                        alt={product.data.imageAlt || product.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <Eyebrow size="small" className="text-secondary">{product.data.eyebrow}</Eyebrow>
                      <h3 className="font-display text-headline-md text-on-surface">{product.title}</h3>
                    </div>
                    {typeof product.data.price === "number" && (
                      <span className="font-display text-title-lg text-primary shrink-0 tabular-nums">
                        ${product.data.price}
                      </span>
                    )}
                  </div>
                  <div className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty [&_p+p]:mt-3">
                    {descriptions[products.indexOf(product)]}
                  </div>
                </div>
                <div className="border-outline-variant flex flex-col gap-4 border-t pt-5">
                  {product.data.note && (
                    <p className="font-body text-body-sm text-on-surface-variant">{product.data.note}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => setBagCount((count) => count + 1)}
                    className="bg-primary text-on-primary hover:bg-secondary inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 py-3 font-body text-label-lg font-bold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Add to bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="font-body text-body-md text-on-surface-variant py-8" role="status">
            New offerings are on their way. Please check back soon.
          </p>
        )}
      </div>
    </section>
  );
}
