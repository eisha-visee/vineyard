import { ChevronDown } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

interface Faq {
  question: string;
  answer: string;
  link?: boolean;
}

const FAQS: readonly Faq[] = [
  {
    question: "Do I need a reservation?",
    answer: "Walk-ins are always welcome at the Vineyard + Mercato during regular hours; groups of 6 or more are invited to call ahead. Pick-Your-Own flower farm sessions may require advance tickets depending on the season.",
  },
  {
    question: "Are children welcome?",
    answer: "Families and accompanied children are warmly welcome across the property, including the Mercato and seasonal Flower Farm fields. Please keep little ones close by near the vines and tasting areas.",
  },
  {
    question: "Can I bring my dog?",
    answer: "Friendly, leashed dogs are welcome in designated outdoor patio and lawn areas. Only service animals are permitted inside the Mercato and tasting room; please check seasonal field guidelines before bringing pets into the flower rows.",
  },
  {
    question: "Can I bring outside food or beverages?",
    answer: "Because we offer curated specialty foods, cheeses and provisions in the Mercato alongside our estate wines, outside alcohol is not permitted on the property. Light snacks for young children are always fine.",
  },
  {
    question: "Is the property accessible?",
    answer: "Accessible parking, step-free entry into the tasting room and Mercato, and accessible restrooms are available on-site. Please note that the Flower Farm fields feature natural grass and soil pathways that can be uneven depending on weather.",
  },
  {
    question: "Where should I park?",
    answer: "Complimentary on-site parking is available along Lost Acres Road at the main Vineyard + Mercato lot, with dedicated signage for seasonal Flower Farm check-in and overflow parking during busy harvest weekends.",
  },
  {
    question: "What happens if it rains?",
    answer: "The Vineyard + Mercato remains open rain or shine with cozy indoor seating inside the tasting barn. For Pick-Your-Own flower farm sessions, inclement weather updates and rescheduling options are shared prior to your time slot.",
  },
  {
    question: "How do I know what’s currently blooming?",
    answer: "Our blooms follow the natural rhythm of the seasons. We regularly share field conditions, opening announcements and seasonal updates on social media.",
    link: true,
  },
];

export function VisitFaq() {
  return (
    <section id="before-you-visit" className="bg-surface py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-4">
          <Eyebrow>Before You Visit</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            A few things <em className="italic">to know.</em>
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            We want your time at Lost Acres to be as enjoyable as possible. Here are a few helpful things to know before heading our way.
          </p>
        </div>
        <div className="border-outline-variant divide-outline-variant border-t lg:col-span-8">
          {FAQS.map(({ question, answer, link }, index) => (
            <details key={question} open={index === 0} className="group border-outline-variant border-b py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-primary">
                <h3 className="font-display text-title-lg text-on-surface">{question}</h3>
                <ChevronDown className="text-primary size-5 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose pt-4 text-pretty">{answer}</p>
              {link && (
                <a
                  href="https://www.instagram.com/lostacresvineyard/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-label-lg text-primary mt-4 inline-flex font-bold uppercase underline underline-offset-4 hover:text-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Follow along
                </a>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
