export type FlowerOffering = {
  slug: string;
  title: string;
  body: string;
  data: {
    kind: "experience" | "subscription" | "private" | "gift";
    sortOrder: number;
    eyebrow: string;
    image?: string;
    imageAlt?: string;
    note?: string;
    price?: number;
    status: "published" | "draft";
  };
};
