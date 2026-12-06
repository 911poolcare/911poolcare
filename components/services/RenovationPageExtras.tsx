import Link from "next/link";
import { CheckCircle2, MessageSquare, Phone } from "lucide-react";
import type { City } from "@/content/cities";
import { cities } from "@/content/cities";
import {
  finishTypes,
  renovationFaqs,
  renovationFinishes,
  renovationFinishesIntro,
  renovationCertifiedInstallers,
  renovationLeakCheckBeforePlaster,
  renovationInstallerBadges,
  renovationProcess,
  renovationQualityChecklist,
  renovationSlug,
} from "@/content/renovations";
import { renovationShowcase } from "@/content/galleries";
import {
  getCityServiceProgressSets,
  getFeaturedRenovationCollages,
  getServiceProgressSets,
} from "@/content/media";
import { poolStartupGuide } from "@/content/pool-startup";
import { pricing } from "@/content/pricing";
import { site } from "@/content/site";
import { getTeamForService } from "@/content/team";
import { BeforeAfterGallery } from "@/components/gallery/BeforeAfterGallery";
import { JobProgressGallery } from "@/components/gallery/JobProgressGallery";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { FinancingCallout } from "@/components/services/FinancingCallout";
import { LeakRenoBridge } from "@/components/services/LeakRenoBridge";
import { TeamSection } from "@/components/team/TeamSection";
import { Button } from "@/components/ui/Button";
import { getCityServiceLocalFaqs } from "@/content/city-service-local";
import { getCityServicePath } from "@/lib/local-seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

type RenovationPageExtrasProps = {
  city?: City;
};

export function RenovationPageExtras({ city }: RenovationPageExtrasProps) {
  const areaLabel = city ? `${city.name} and surrounding areas` : "Central Texas";
  const collageSets = getFeaturedRenovationCollages(city?.slug);
  const progressSets = (
    city
      ? getCityServiceProgressSets(renovationSlug, city.slug, city, 3)
      : getServiceProgressSets(renovationSlug, 6)
  ).filter((set) => !collageSets.some((item) => item.id === set.id));
  const specialists = getTeamForService("pool-renovations");
  const baseFaqs =
    (city ? getCityServiceLocalFaqs(city.slug, renovationSlug) : undefined) ?? renovationFaqs;
  const faqs = baseFaqs.some((item) => item.question === poolStartupGuide.faq.question)
    ? baseFaqs
    : [...baseFaqs, poolStartupGuide.faq];

  return (
    <>
      <FaqJsonLd items={faqs} />

      {/* Proof first — paid traffic needs to see results before finishes lists */}
      {collageSets.length === 0 ? (
        <BeforeAfterGallery images={renovationShowcase} />
      ) : null}

      <LeakRenoBridge from="renovation" citySlug={city?.slug} />

      <Section muted>
        <Container className="space-y-4">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-brand-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">
                {pricing.renovation.consultationLabel}
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900 sm:text-xl">
                Get a clear renovation plan for your pool — no pressure.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pricing.renovation.consultationDescription} Serving {areaLabel}.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button href="/contact" size="lg">
                <MessageSquare className="h-5 w-5" aria-hidden />
                Request free consultation
              </Button>
              <Button href={site.phoneHref} variant="outline" size="lg" className="border-brand-700 text-brand-800 hover:bg-brand-50">
                <Phone className="h-5 w-5" aria-hidden />
                Call {site.phone}
              </Button>
            </div>
          </div>

          <FinancingCallout />
        </Container>
      </Section>

      <Section muted>
        <Container>
          <SectionHeading
            eyebrow="Renovation pricing"
            title="Base pricing for replaster and full renovations"
            description="Published starting points so you can ballpark a project before the on-site consultation."
          />
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-6 sm:grid-cols-2">
              <article className="rounded-2xl border border-brand-300 bg-brand-50 p-6 ring-2 ring-brand-200">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">
                  Starting replaster scope
                </p>
                <p className="mt-2 text-4xl font-bold text-slate-900">
                  ${pricing.renovation.startingAt.toLocaleString()}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-slate-700">
                  {pricing.renovation.startingSummary}
                </p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Most full renovations
                </p>
                <p className="mt-2 text-4xl font-bold text-slate-900">
                  ${pricing.renovation.fullRenovationRange.low.toLocaleString()}-${pricing.renovation.fullRenovationRange.high.toLocaleString()}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-slate-600">
                  {pricing.renovation.fullRenovationSummary}
                </p>
              </article>
            </div>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">
                {pricing.renovation.includedHeading}
              </h3>
              <ul className="mt-4 space-y-3">
                {pricing.renovation.includedItems.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {pricing.renovation.includedNote}
              </p>
            </article>
          </div>
        </Container>
      </Section>

      {progressSets.length > 0 ? (
        <JobProgressGallery
          sets={progressSets}
          title={
            city
              ? `Renovation progress — ${city.name} pools`
              : collageSets.length > 0
                ? "More renovation projects"
                : "Renovation before, during & after"
          }
          description="Multiple photos from the same replaster or remodel job — stripped, resurfaced, and finished."
        />
      ) : null}

      <Section muted>
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Finishes we install"
              title="Pool surface materials for renovations & replasters"
              description={renovationFinishesIntro}
              align="left"
            />
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {renovationCertifiedInstallers} {renovationLeakCheckBeforePlaster}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {renovationInstallerBadges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-brand-800 ring-1 ring-brand-200"
                >
                  {badge}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-slate-600">
              <Link href="/warranty" className="font-medium text-brand-700 hover:text-brand-800">
                Workmanship and manufacturer warranty
              </Link>
              {" · "}
              <Link
                href="/resources/austin-pool-hard-water"
                className="font-medium text-brand-700 hover:text-brand-800"
              >
                Austin hard water and finishes
              </Link>
              {" · "}
              <Link
                href={poolStartupGuide.href}
                className="font-medium text-brand-700 hover:text-brand-800"
              >
                New plaster startup guide
              </Link>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {city
                ? `We help ${city.name}-area homeowners and property managers choose the right finish for their replaster or renovation — not a one-size-fits-all recommendation.`
                : "We help you choose the right finish for your replaster or renovation — not a one-size-fits-all recommendation."}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Materials we install in {areaLabel}
            </h3>
            <ul className="mt-4 space-y-4">
              {renovationFinishes.map((finish) => (
                <li key={finish.title}>
                  <p className="font-medium text-slate-900">{finish.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {finish.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section muted>
        <Container>
          <SectionHeading
            eyebrow="Finishes & Services"
            title="Pool renovation options we provide"
            description="From replaster and premium finishes to tile, coping, and complete pool remodels."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {finishTypes.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section muted>
        <Container>
          <SectionHeading
            eyebrow="Our Process"
            title="How a pool renovation works"
            description="Free consultation first — then a clear plan, professional execution, and a pool you'll want to show off."
          />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {renovationProcess.map((step) => (
              <li
                key={step.step}
                className="rounded-2xl border border-brand-200 bg-brand-50/50 p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">
                After the plaster
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {poolStartupGuide.headline}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {city
                  ? `The fill, brush, and 6-visit schedule we follow after a replaster in ${city.name} — and what to avoid through Day 30.`
                  : poolStartupGuide.renovationBlurb}
              </p>
            </div>
            <Button href={poolStartupGuide.href} size="lg" className="shrink-0">
              Read the startup guide
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow={renovationQualityChecklist.eyebrow}
            title={renovationQualityChecklist.title}
            description={renovationQualityChecklist.description}
          />
          <ul className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
            {renovationQualityChecklist.items.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-slate-700">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <TeamSection
        members={specialists}
        muted
        eyebrow="Your project lead"
        title="A dedicated renovation project manager"
        description="Chris stays your point of contact from free consultation through final walkthrough — so you're never wondering who's running the job."
      />

      <Section>
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Renovation FAQ"
            title={
              city
                ? `Common pool renovation questions in ${city.name}`
                : "Common pool renovation questions"
            }
          />
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {faqs.map((item) => (
              <div key={item.question} className="px-5 py-5 sm:px-6">
                <h3 className="font-semibold text-slate-900">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.answer}</p>
                {item.question === poolStartupGuide.faq.question ? (
                  <p className="mt-3">
                    <Link
                      href={poolStartupGuide.href}
                      className="text-sm font-semibold text-brand-700 hover:text-brand-800"
                    >
                      Read the startup guide
                    </Link>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {!city ? (
        <Section muted>
          <Container>
            <SectionHeading
              eyebrow="Service Areas"
              title="Pool replaster near you"
              description="Local replaster and resurfacing pages across Central Texas."
            />
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {cities.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={getCityServicePath(renovationSlug, area.slug)}
                    className="block rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50"
                  >
                    Pool replaster in {area.name}, TX
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
