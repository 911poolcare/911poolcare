import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { poolCareOffering } from "@/content/service-offering";
import { pricing } from "@/content/pricing";
import { services } from "@/content/services";
import { defaultOpenGraphImage } from "@/content/og-images";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const title = `Pool Repair in Austin & Central Texas | ${site.name}`;
const description =
  "Pool repair in Austin and Central Texas: leak detection and repair, equipment repair, renovations, and certified inspections. Call 512-947-2023.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: `${site.urls.site}/services/pool-repair`,
  },
  openGraph: {
    title,
    description,
    url: `${site.urls.site}/services/pool-repair`,
    images: [defaultOpenGraphImage],
  },
};

const repairPaths = [
  {
    problem: "The pool is losing water",
    action: "Start with leak detection and repair",
    href: "/services/pool-leak-detection",
    detail: `Residential leak detection is $${pricing.leakDetection.poolOnlySinglePump} for a pool or spa, or $${pricing.leakDetection.poolAndSpaSinglePump} for a pool and spa. We locate the leak, then complete the pool leak repair.`,
  },
  {
    problem: "The pump, heater, or automation is down",
    action: "Schedule equipment repair",
    href: "/services/pool-equipment-repair",
    detail: `Standard equipment diagnostics are $${pricing.equipment.diagnosticFee}, with a $${pricing.equipment.repairCredit} credit toward approved repairs.`,
  },
  {
    problem: "The plaster, tile, or coping is worn",
    action: "Ask about renovation and replaster",
    href: "/services/pool-renovations",
    detail: `${pricing.renovation.startingSummary} We leak-check every pool before we plaster.`,
  },
  {
    problem: "You are buying or selling a home",
    action: "Book a certified pool inspection",
    href: "/services/pool-inspections",
    detail: `A certified inspection is $${pricing.inspection.baseFee} for the pool, plus $${pricing.inspection.additionalBodyOfWater} for each additional body of water.`,
  },
] as const;

export default function PoolRepairPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <Container className="py-14 lg:py-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-200">
            Austin & Central Texas
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Pool repair in Austin and Central Texas
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100">
            Pool losing water, equipment down, or the surface worn? We find the
            problem, explain the repair, and complete the work. Serving Austin
            and surrounding areas. Based in Leander.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={site.phoneHref} variant="secondary" size="lg">
              <Phone className="h-5 w-5" aria-hidden />
              Call {site.phone}
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              <MessageSquare className="h-5 w-5" aria-hidden />
              Request Service
            </Button>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Start with the problem"
            title="What kind of pool repair do you need?"
            description="Pick the problem that matches your pool. Each page has pricing, the process, and local city pages."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {repairPaths.map((path) => (
              <article
                key={path.href}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                  {path.problem}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">
                  {path.action}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {path.detail}
                </p>
                <Link
                  href={path.href}
                  className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  {path.action}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section muted>
        <Container>
          <SectionHeading
            eyebrow="Our services"
            title={poolCareOffering.servicesHeading}
            description="Veteran-owned, licensed, and insured. Based in Leander."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative aspect-[16/9] bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-slate-900">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
