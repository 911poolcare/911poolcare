import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MessageSquare, Phone } from "lucide-react";
import {
  equipmentSpecialtyPages,
  equipmentSpecialtyPaths,
  equipmentTrustSignals,
  type EquipmentSpecialtyId,
} from "@/content/equipment-seo";
import { pricing } from "@/content/pricing";
import { site } from "@/content/site";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCityServicePath } from "@/lib/local-seo";

const specialtyHeroes: Record<
  EquipmentSpecialtyId,
  { src: string; alt: string }
> = {
  pump: {
    src: "/images/equipment/2aca84_6aead728145540548959869b7e5d1fb4.jpg",
    alt: "Pool pump and filter equipment repair at the equipment pad by 911 Pool Care",
  },
  heater: {
    src: "/images/equipment/2aca84_f3c1257e9f0044c1a974b0a004d26a56.jpg",
    alt: "Pool heater and plumbing equipment service by 911 Pool Care",
  },
  automation: {
    src: "/images/hero/carousel-equipment-repair.jpg",
    alt: "Pool equipment and electrical panel repair by 911 Pool Care",
  },
};

const relatedLinks: Record<
  EquipmentSpecialtyId,
  { href: string; label: string }[]
> = {
  pump: [
    { href: equipmentSpecialtyPaths.heater, label: "Pool heater diagnostics and repair" },
    {
      href: equipmentSpecialtyPaths.automation,
      label: "Pool automation repair and installation",
    },
  ],
  heater: [
    { href: equipmentSpecialtyPaths.pump, label: "Professional pool pump repair" },
    {
      href: equipmentSpecialtyPaths.automation,
      label: "Pool automation repair and installation",
    },
  ],
  automation: [
    { href: equipmentSpecialtyPaths.pump, label: "Professional pool pump repair" },
    { href: equipmentSpecialtyPaths.heater, label: "Pool heater diagnostics and repair" },
  ],
};

type EquipmentSpecialtyPageProps = {
  specialtyId: EquipmentSpecialtyId;
};

export function EquipmentSpecialtyPage({ specialtyId }: EquipmentSpecialtyPageProps) {
  const page = equipmentSpecialtyPages[specialtyId];
  const hero = specialtyHeroes[specialtyId];
  const contactHref = "/contact";

  return (
    <>
      <FaqJsonLd items={page.faqs} />
      <ServiceJsonLd
        name={page.h1}
        serviceType={page.serviceType}
        description={page.metaDescription}
        url={`${site.urls.site}${page.path}`}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <Container className="relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                {
                  label: "Pool Equipment Repair",
                  href: "/services/pool-equipment-repair",
                },
                { label: page.h1.replace(" in Greater Austin", ""), href: page.path },
              ]}
            />
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-brand-100">{page.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={contactHref} variant="secondary" size="lg">
                <MessageSquare className="h-5 w-5" aria-hidden />
                Schedule Equipment Repair
              </Button>
              <Button href={site.phoneHref} variant="outline" size="lg">
                <Phone className="h-5 w-5" aria-hidden />
                Call {site.phone}
              </Button>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {equipmentTrustSignals.map((signal) => {
                const href = "href" in signal ? signal.href : undefined;
                const external = "external" in signal ? signal.external : false;
                return (
                  <li key={signal.label}>
                    {href ? (
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/20 transition-colors hover:bg-white/25 sm:text-sm"
                      >
                        {signal.label}
                      </a>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/20 sm:text-sm">
                        {signal.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-brand-100">
              {page.diagnosticHeading}. {creditShort()}
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <Section muted>
        <Container>
          <SectionHeading
            eyebrow="Warning signs"
            title={page.symptomsHeading}
            description="These symptoms can have more than one cause. Professional diagnosis is necessary before parts or replacements are ordered."
          />
          <ul className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
            {page.symptoms.map((item) => (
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

      <Section>
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              eyebrow="What we do"
              title={page.capabilitiesHeading}
              align="left"
            />
            <ul className="mt-6 space-y-3">
              {page.capabilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-6">
            <h3 className="text-lg font-semibold text-slate-900">{page.brandsHeading}</h3>
            <ul className="mt-4 space-y-2">
              {page.brands.map((brand) => (
                <li key={brand} className="text-sm leading-relaxed text-slate-700">
                  {brand}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{page.brandsNote}</p>
          </div>
        </Container>
      </Section>

      <Section muted>
        <Container className="max-w-3xl">
          <SectionHeading title={page.repairReplaceHeading} />
          <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            {page.repairReplaceBody.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-slate-700">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Transparent pricing" title={page.diagnosticHeading} />
          <div className="mt-8 rounded-2xl border border-brand-200 bg-brand-50 p-6">
            <p className="text-sm leading-relaxed text-slate-700">
              {page.diagnosticSummary}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              {pricing.equipment.diagnosticsNote}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href={contactHref} variant="secondary">
                Schedule Equipment Repair
              </Button>
              <Button href={site.phoneHref} variant="outline">
                Call {site.phone}
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section muted>
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions"
          />
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {page.faqs.map((item) => (
              <div key={item.question} className="px-5 py-5 sm:px-6">
                <h3 className="font-semibold text-slate-900">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-slate-600">
            Back to{" "}
            <Link
              href="/services/pool-equipment-repair"
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              Greater Austin pool equipment repair
            </Link>
            {" · "}
            {relatedLinks[specialtyId].map((link, index) => (
              <span key={link.href}>
                {index > 0 ? " · " : null}
                <Link
                  href={link.href}
                  className="font-semibold text-brand-700 hover:text-brand-800"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
          <p className="mt-4 text-center text-sm text-slate-600">
            Local equipment pages:{" "}
            <Link
              href={getCityServicePath("pool-equipment-repair", "austin")}
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              Austin
            </Link>
            {", "}
            <Link
              href={getCityServicePath("pool-equipment-repair", "cedar-park")}
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              Cedar Park
            </Link>
            {", "}
            <Link
              href={getCityServicePath("pool-equipment-repair", "leander")}
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              Leander
            </Link>
            {", "}
            <Link
              href={getCityServicePath("pool-equipment-repair", "round-rock")}
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              Round Rock
            </Link>
            {", "}
            <Link
              href={getCityServicePath("pool-equipment-repair", "georgetown")}
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              Georgetown
            </Link>
            {", "}
            <Link
              href={getCityServicePath("pool-equipment-repair", "pflugerville")}
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              Pflugerville
            </Link>
            .
          </p>
        </Container>
      </Section>
    </>
  );
}

function creditShort() {
  return `If you proceed with the recommended repair, a $${pricing.equipment.repairCredit} credit applies toward the repair cost.`;
}
