import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowRight, ArrowUpRight, Globe2, Scale, UserRound } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CtaBand } from "@/src/components/cta-band";
import { withEmphasis } from "@/src/components/emphasis";
import { AdvisoryPreview } from "@/src/components/motion/advisory-preview";
import { CountUp } from "@/src/components/motion/count-up";
import { FaqScroll } from "@/src/components/motion/faq-scroll";
import { FeaturedGrid } from "@/src/components/motion/featured-grid";
import { HeroMedia } from "@/src/components/motion/hero-media";
import { IrisReveal } from "@/src/components/motion/iris-reveal";
import { ProcessStage } from "@/src/components/motion/process-stage";
import { Reveal } from "@/src/components/motion/reveal";
import { Roll } from "@/src/components/motion/roll";
import { SplitHeading } from "@/src/components/motion/split-heading";
import { TrustMarquee } from "@/src/components/motion/trust-marquee";
import { PersonaCards } from "@/src/components/persona-cards";
import { SampleBadge } from "@/src/components/sample-badge";
import { SectionHeading } from "@/src/components/section-heading";
import { SiteFooter } from "@/src/components/site-footer";
import { SiteHeader } from "@/src/components/site-header";
import { TestimonialCarousel } from "@/src/components/testimonial-carousel";
import {
  advisoryServices,
  buyerSteps,
  demoFeaturedListings,
  fiduciaryPrinciples,
  homepageFaqs,
  homepagePersonas,
  homepageStats,
  recentClosings,
  sellerSteps,
  testimonials,
} from "./data";
import { getFeaturedListings } from "./get-featured-listings";

const container = "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10";

/** Existing sample photos used as hover previews for each advisory service. */
const advisoryPreviewImages: Record<string, string> = {
  "real-estate": "/sample/commercial-1.jpg",
  capital: "/sample/services-2.jpg",
  franchise: "/sample/franchise-1.jpg",
  visas: "/sample/marine-2.jpg",
};

function Hero() {
  return (
    // Pulls up under the sticky, transparent header (76px + 1px sentinel).
    <section className="bg-ink relative isolate -mt-[77px] overflow-hidden pt-[77px]">
      <HeroMedia>
        <Image
          alt=""
          className="object-cover object-center"
          fetchPriority="high"
          fill
          loading="eager"
          sizes="100vw"
          src="/southwest-florida-waterfront.jpg"
        />
      </HeroMedia>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(14_42_35/0.95)_0%,rgb(14_42_35/0.7)_50%,rgb(14_42_35/0.2)_100%)]"
      />
      <div className={`${container} pt-20 pb-10 sm:pt-28 lg:pt-36`}>
        <div className="max-w-5xl">
          <Reveal after={0.35} as="p" className="label-mono text-brass">
            Southwest Florida · M&amp;A Advisory
          </Reveal>
          <SplitHeading as="h1" className="type-display text-sand mt-7" play="load">
            {withEmphasis("Sell your business *quietly*.")}{" "}
            <span className="lg:block">Buy one with confidence.</span>
          </SplitHeading>
          <Reveal after={0.55} as="p" className="text-mist mt-8 text-lg">
            Business owners across Manatee and Sarasota counties can pursue a
            thoughtful valuation with strict confidentiality.
          </Reveal>
          <Reveal after={0.7} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              className="bg-brass text-ink focus-visible:outline-brass inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-medium transition-colors hover:bg-[#c29b58] focus-visible:outline-2 focus-visible:outline-offset-4"
              data-magnetic
              href="/sell-a-business"
              prefetch={false}
            >
              <Roll>Request a valuation</Roll>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              className="border-sand/35 text-sand hover:bg-sand/10 focus-visible:outline-brass inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
              data-magnetic
              href="/businesses-for-sale"
              prefetch={false}
            >
              <Roll>Browse listings</Roll>
            </Link>
          </Reveal>
        </div>
      </div>
      <div className="pb-6">
        <TrustMarquee items={homepageStats} />
      </div>
    </section>
  );
}

function ListingFallback() {
  return (
    <div
      aria-label="Loading featured listings"
      className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      role="status"
    >
      {Array.from({ length: 3 }, (_, index) => (
        <div
          aria-hidden="true"
          className="border-line bg-paper h-[30rem] animate-pulse rounded-[14px] border"
          key={index}
        />
      ))}
      <span className="sr-only">Loading featured listings.</span>
    </div>
  );
}

async function FeaturedListingResults() {
  await connection();
  const designPreview = process.env.HOMEPAGE_DESIGN_PREVIEW === "true";
  const listings = designPreview
    ? demoFeaturedListings.map((listing, index) => ({
        ...listing,
        id: `design-preview-${index + 1}`,
      }))
    : await getFeaturedListings();

  if (listings.length === 0) {
    return (
      <p className="border-line bg-paper text-stone rounded-[14px] border p-6">
        There are no featured opportunities available at this time. Please
        contact our team to discuss your acquisition criteria.
      </p>
    );
  }

  return <FeaturedGrid listings={listings} />;
}

function FeaturedListings() {
  return (
    <section className="bg-sand py-24 sm:py-32">
      <div className={container}>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            description="Further details are shared confidentially with qualified buyers."
            eyebrow="Confidential opportunities"
            title="Businesses available *now*."
          />
          <Link
            className="arrow-slide text-ink hover:text-brass-deep focus-visible:outline-brass-deep inline-flex min-h-11 shrink-0 items-center gap-2 font-medium underline decoration-1 underline-offset-[6px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
            href="/businesses-for-sale"
            prefetch={false}
          >
            View all businesses
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="mt-14">
          <Suspense fallback={<ListingFallback />}>
            <FeaturedListingResults />
          </Suspense>
        </div>
        <p className="text-stone mt-6 text-xs leading-5">
          Listing information is illustrative for this concept demo. Actual
          opportunity terms require independent verification and a signed
          confidentiality agreement.
        </p>
      </div>
    </section>
  );
}

function ProcessSection() {
  const triggerClass =
    "h-12 flex-none px-1 text-base font-medium text-stone data-active:text-ink after:bg-brass focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-deep";

  return (
    <section className="bg-paper border-line border-y py-24 sm:py-32">
      <div className={container}>
        <SectionHeading
          description="Whether planning a sale or evaluating an acquisition, a clear process helps protect value and confidentiality."
          eyebrow="Methodical advisory"
          title="A *disciplined* process, start to close."
        />
        <Tabs className="mt-12" defaultValue="selling">
          <TabsList
            aria-label="Choose a transaction process"
            className="border-line h-auto w-full justify-start gap-8 border-b p-0"
            variant="line"
          >
            <TabsTrigger className={triggerClass} value="selling">
              Selling a business
            </TabsTrigger>
            <TabsTrigger className={triggerClass} value="buying">
              Buying a business
            </TabsTrigger>
          </TabsList>
          <TabsContent value="selling">
            <ProcessStage steps={sellerSteps} />
          </TabsContent>
          <TabsContent value="buying">
            <ProcessStage steps={buyerSteps} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function AdvisoryServices() {
  return (
    <section className="bg-sand py-24 sm:py-32">
      <div className={container}>
        <SectionHeading
          description="Deal support for owner-operators, private buyers, and corporate acquirers."
          eyebrow="Advisory services"
          title="Beyond the *sale* itself."
        />
        <AdvisoryPreview images={Object.values(advisoryPreviewImages)}>
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {advisoryServices.map((service, index) => (
              <Reveal
                as="li"
                className="group rule-grow border-line bg-paper relative flex flex-col overflow-hidden rounded-[14px] border p-8 sm:p-10"
                d={index}
                data-preview={advisoryPreviewImages[service.icon]}
                key={service.title}
              >
                <h3 className="shift-title type-h3 text-ink">{service.title}</h3>
                <p className="text-stone mt-4">{service.description}</p>
                <Link
                  className="arrow-slide text-ink hover:text-brass-deep focus-visible:outline-brass-deep mt-8 inline-flex min-h-11 items-center gap-2 self-start font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
                  href={service.href}
                  prefetch={false}
                >
                  {service.linkLabel}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </AdvisoryPreview>
      </div>
    </section>
  );
}

function InvestorBand() {
  return (
    <section className="bg-ink py-24 sm:py-32">
      <div
        className={`${container} grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end`}
      >
        <div>
          <Reveal as="p" className="label-mono text-brass">
            Global inward investment
          </Reveal>
          <SplitHeading className="type-h2 text-sand mt-5 max-w-3xl">
            {withEmphasis(
              "Investing from abroad? Buy a Florida business with *clarity*.",
            )}
          </SplitHeading>
          <Reveal after={0.3} as="p" className="text-mist mt-6 text-lg">
            We help international buyers explore operating businesses and
            coordinate with qualified U.S. immigration counsel. Visa eligibility
            and strategy should be reviewed with licensed professionals.
          </Reveal>
        </div>
        <Reveal after={0.2}>
          <ul className="flex flex-wrap gap-2.5">
            {[
              "E-2 Treaty Investor",
              "EB-5 Direct Investment",
              "L-1 Intracompany Transfer",
            ].map((pathway) => (
              <li
                className="border-line-dark text-sand inline-flex min-h-11 items-center rounded-full border px-5 text-sm"
                key={pathway}
              >
                {pathway}
              </li>
            ))}
          </ul>
          <p className="text-mist mt-6 text-sm leading-6">
            Fluent English, Spanish, Portuguese &amp; German advisory available.
          </p>
          <Link
            className="arrow-slide text-sand hover:text-brass focus-visible:outline-brass mt-6 inline-flex min-h-11 items-center gap-2 font-medium underline decoration-1 underline-offset-[6px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
            href="/investor-visas"
            prefetch={false}
          >
            Explore investor pathways
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <p className="text-mist/80 mt-8 max-w-xl text-xs leading-5">
            Palmgate Business Advisors provides intermediary brokerage services
            and coordinates with qualified immigration counsel. This is not
            immigration or legal advice.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function FiduciarySection() {
  const principleIcons = [UserRound, Globe2, Scale];

  return (
    <section className="bg-sand py-24 sm:py-32">
      <div className={container}>
        <SectionHeading
          description="Our approach combines owner perspective, thoughtful outreach, and disciplined transaction coordination."
          eyebrow="How we work"
          title="Advice with your *interests* first."
        />
        <ul className="border-line mt-14 grid border-t md:grid-cols-3">
          {fiduciaryPrinciples.map((principle, index) => {
            const Icon = principleIcons[index];

            return (
              <Reveal
                as="li"
                className="border-line border-b py-8 md:border-b-0 md:px-8 md:py-10 md:not-first:border-l md:first:pl-0"
                d={index}
                key={principle.title}
              >
                <Icon
                  aria-hidden="true"
                  className="text-brass-deep size-6"
                  strokeWidth={1.5}
                />
                <h3 className="type-h3 text-ink mt-6">{principle.title}</h3>
                <p className="text-stone mt-3">{principle.description}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ClosingsSection() {
  return (
    <section className="bg-paper border-line border-y py-24 sm:py-32">
      <div className={container}>
        <SectionHeading
          description="Illustrative examples; deal details, enterprise names, and client identities are kept confidential."
          eyebrow="Sample transactions"
          title="Illustrative *closings*."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {recentClosings.map((closing, index) => (
            <Reveal
              as="li"
              className="border-line bg-sand flex flex-col rounded-[14px] border p-7"
              d={index}
              key={closing.industry}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="label-mono text-stone">Sold</span>
                <SampleBadge label="Sample" />
              </div>
              <h3 className="type-h3 text-ink mt-6">{closing.industry}</h3>
              <p className="text-stone mt-2 text-sm">{closing.location}</p>
              <dl className="border-line mt-auto grid grid-cols-2 gap-3 border-t pt-5 text-sm">
                <div className="mt-5">
                  <dt className="label-mono text-stone">Days</dt>
                  <dd className="type-h3 text-ink mt-1">
                    <CountUp value={closing.daysToClose} />
                  </dd>
                </div>
                <div className="mt-5">
                  <dt className="label-mono text-stone">Result</dt>
                  <dd className="text-ink mt-1 font-medium">{closing.result}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="bg-sand py-24 sm:py-32">
      <div className={container}>
        <p className="mx-auto mb-6 text-center">
          <SampleBadge label="Sample testimonials · demo content" />
        </p>
        <SectionHeading
          align="center"
          description="Illustrative sample feedback for this concept demo; client names and outcomes are not verified."
          eyebrow="Client perspective"
          title="In their *words*."
        />
        <Reveal className="mt-14">
          <TestimonialCarousel testimonials={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <SiteHeader overlay />
      <main>
        <Hero />

        <section className="bg-sand pt-24 sm:pt-32">
          <div className={container}>
            <PersonaCards items={homepagePersonas} />
          </div>
        </section>

        <FeaturedListings />
        <ProcessSection />
        <AdvisoryServices />
        <IrisReveal />
        <InvestorBand />
        <FiduciarySection />
        <ClosingsSection />
        {/* Only rendered when real testimonials exist (none in this demo). */}
        {testimonials.length > 0 ? <TestimonialsSection /> : null}

        <section className="bg-paper border-line border-t py-24 sm:py-32">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <SectionHeading
              align="center"
              description="Answers to common questions about selling and buying a business in Southwest Florida."
              eyebrow="Clear answers"
              title="Frequently asked *questions*."
            />
            <div className="mt-12">
              <FaqScroll items={homepageFaqs} />
            </div>
          </div>
        </section>

        <CtaBand
          description="Discover what qualified buyers may be paying for businesses like yours in Manatee and Sarasota counties."
          primaryHref="/sell-a-business"
          primaryLabel="Request a valuation"
          title="Thinking about selling in the next 2 *years*?"
          tone="bronze"
        />
      </main>
      <SiteFooter />
    </>
  );
}
