export type ShopProduct = {
  slug: string;
  title: string;
  body: string;
  data: {
    category: "subscriptions" | "bloom-bucks" | "bunches";
    sortOrder: number;
    eyebrow: string;
    image?: string;
    imageAlt?: string;
    note?: string;
    price?: number;
    status: "published" | "draft";
  };
};
