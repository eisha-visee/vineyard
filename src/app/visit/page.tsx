import type { Metadata } from "next";
import { VisitPage } from "@/components/visit/visit-page";

export const metadata: Metadata = {
  title: "Visit | Lost Acres Vineyard + Mercato",
  description:
    "Plan a visit to Lost Acres Vineyard + Mercato in North Granby, Connecticut. Find directions, weekend hours, flower farm information and answers to common questions.",
};

export default function Page() {
  return <VisitPage />;
}
