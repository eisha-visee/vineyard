import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function VisitContact() {
  return (
    <section id="contact" className="bg-surface-sage border-outline-variant border-y py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <Eyebrow>Contact Us</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            We&apos;d love to <em className="italic">hear from you.</em>
          </h2>
          <p className="font-body text-body-lg text-on-surface-sage max-w-prose text-pretty">
            Have a question about your upcoming visit, our wines, the Mercato or something blooming in the fields? We&apos;re happy to help.
          </p>
          <Button href="mailto:hello@lostacresvineyard.com">Get in Touch</Button>
        </div>
        <dl className="border-outline-variant divide-outline-variant border-t divide-y lg:col-span-7">
          <div className="grid grid-cols-1 items-center gap-3 py-6 sm:grid-cols-12 sm:gap-4">
            <dt className="font-body text-label-sm text-secondary font-bold uppercase sm:col-span-4">Email</dt>
            <dd className="sm:col-span-8"><a href="mailto:hello@lostacresvineyard.com" className="font-display text-title-lg text-on-surface break-words hover:text-tertiary">hello@lostacresvineyard.com</a></dd>
          </div>
          <div className="grid grid-cols-1 items-center gap-3 py-6 sm:grid-cols-12 sm:gap-4">
            <dt className="font-body text-label-sm text-secondary font-bold uppercase sm:col-span-4">Phone</dt>
            <dd className="sm:col-span-8"><a href="tel:+18603249481" className="font-display text-title-lg text-on-surface tabular-nums hover:text-tertiary">860.324.9481</a></dd>
          </div>
          <div className="grid grid-cols-1 items-center gap-3 py-6 sm:grid-cols-12 sm:gap-4">
            <dt className="font-body text-label-sm text-secondary font-bold uppercase sm:col-span-4">Social Media</dt>
            <dd className="flex flex-wrap items-center gap-6 sm:col-span-8">
              <a href="https://www.instagram.com/lostacresvineyard/" target="_blank" rel="noopener noreferrer" className="font-display text-title-lg text-on-surface underline underline-offset-4 hover:text-tertiary">Instagram</a>
              <a href="https://www.facebook.com/lostacresvineyard/" target="_blank" rel="noopener noreferrer" className="font-display text-title-lg text-on-surface underline underline-offset-4 hover:text-tertiary">Facebook</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
