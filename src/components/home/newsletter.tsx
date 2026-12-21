"use client";

import { useState, type FormEvent } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section
      id="newsletter"
      className="bg-primary text-on-primary relative isolate overflow-hidden bg-cover bg-center py-16 before:absolute before:inset-0 before:z-0 before:bg-primary/80 before:content-[''] md:py-24"
      style={{
        backgroundImage: "url('/images/home/newsletter-dahlias.webp')",
      }}
    >
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <Eyebrow className="text-primary-container">Newsletter</Eyebrow>
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-balance">
          A little news from <em className="italic">Lost Acres.</em>
        </h2>
        <p className="font-body text-body-lg text-primary-container text-pretty">
          From what&apos;s blooming in the fields to what&apos;s new in the
          Mercato, be the first to hear about seasonal offerings, new arrivals,
          upcoming experiences and little glimpses of life at Lost Acres.
        </p>
        <p className="font-body text-body-lg text-pretty">
          I&apos;d love to keep you in the loop.{" "}
          <em className="font-script text-headline-md ml-1 not-italic">
            With love, Gabby
          </em>
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-lg flex-col items-stretch gap-4 pt-2 sm:flex-row sm:items-center"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Your email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="font-body text-body-md bg-surface-mat text-on-surface placeholder:text-on-surface-variant focus-visible:outline-primary-container flex-1 rounded-full px-6 py-4 focus-visible:outline-2 focus-visible:outline-offset-2"
          />
          <button
            type="submit"
            className="font-body text-label-lg bg-surface text-on-surface hover:bg-primary-container focus-visible:outline-surface inline-flex items-center justify-center rounded-full px-8 py-4 font-bold uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Count Me In
          </button>
        </form>
        {submitted && (
          <p role="status" className="font-body text-body-sm text-primary-container">
            Thank you for joining the Lost Acres list. We&apos;ll share seasonal
            field notes soon.
          </p>
        )}
      </div>
    </section>
  );
}
