import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { VisitHero } from "@/components/visit/hero";
import { VisitWelcome } from "@/components/visit/welcome";
import { VisitLocation } from "@/components/visit/location";
import { VisitHours } from "@/components/visit/hours";
import { VisitFaq } from "@/components/visit/faq";
import { VisitContact } from "@/components/visit/contact";

export function VisitPage() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        <VisitHero />
        <VisitWelcome />
        <VisitLocation />
        <VisitHours />
        <VisitFaq />
        <VisitContact />
      </main>
      <SiteFooter />
    </>
  );
}
