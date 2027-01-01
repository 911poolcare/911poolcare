import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { City } from "@/content/cities";
import {
  getCityLeakDetectionFaqs,
  leakDetectionCertification,
  leakDetectionEquipmentBrands,
  leakDetectionFaqs,
  leakDetectionPhilosophy,
  leakDetectionServiceProcess,
  leakDetectionSymptoms,
  leakDetectionTools,
  leakRepairTypes,
} from "@/content/leak-detection";
import { pricing } from "@/content/pricing";
import { getTeamForService } from "@/content/team";
import { LeakRenoBridge } from "@/components/services/LeakRenoBridge";
import { TeamSection } from "@/components/team/TeamSection";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCityServicePath } from "@/lib/local-seo";

type LeakDetectionPageExtrasProps = {
  city?: City;
};

export function LeakDetectionPageExtras({ city }: LeakDetectionPageExtrasProps) {
  const areaLabel = city ? `${city.name} and surrounding areas` : "Greater Austin";
  const faqs = city
    ? getCityLeakDetectionFaqs(city.slug, city.name)
    : leakDetectionFaqs;
  const specialists = getTeamForService("pool-leak-detection");
  const repairTitle = city
    ? `Pool leak repair in ${city.name}`
    : "Pool leak repair in Greater Austin";

  return (
    <>
      <Section muted>
        <Container>
          <SectionHeading
            eyebrow="Common warning signs"
            title={leakDetectionSymptoms.title}
            description={leakDetectionSymptoms.intro}
          />
          <ul className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
            {leakDetectionSymptoms.items.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-slate-700">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
            {leakDetectionSymptoms.closing}{" "}
            <Link
              href={leakDetectionSymptoms.evaporationHref}
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              {leakDetectionSymptoms.evaporationLabel}
            </Link>
            .
          </p>
        </Container>
      </Section>

      {city ? (
        <Section>
          <Container className="max-w-3xl text-center">
            <SectionHeading
              eyebrow="Our process"
              title={`How pool leak repair works in ${city.name}`}
              description="We verify water loss, locate the leak, explain the repair, and complete approved work. The full process, methods, and crew details are on the main leak detection page."
            />
            <p className="mt-2 text-sm text-slate-600">
              <Link
                href="/services/pool-leak-detection"
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                See the full leak detection and repair process →
              </Link>
            </p>
          </Container>
        </Section>
      ) : (
        <Section>
          <Container>
            <SectionHeading
              eyebrow="Our process"
              title="How pool leak detection and repair works"
              description={`A clear path from water-loss check to approved repair across ${areaLabel}.`}
            />
            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {leakDetectionServiceProcess.map((step) => (
                <li
                  key={step.step}
                  className="rounded-2xl border border-brand-200 bg-brand-50/50 p-5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                    {step.step}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      )}

      <Section muted>
        <Container>
          <SectionHeading
            eyebrow="Find it, then fix it"
            title={repairTitle}
            description={`Pool leak detection and pool leak repair is a specialty — not an add-on. After we confirm the source in ${areaLabel}, we repair plumbing leaks, shell leaks, fittings, and equipment-pad leaks so the pool holds water again.`}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {leakRepairTypes.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
          {!city ? (
            <p className="mt-8 text-center text-sm text-slate-600">
              Looking for a local page?{" "}
              <Link
                href={getCityServicePath("pool-leak-detection", "leander")}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                Pool leak detection in Leander
              </Link>
              {", "}
              <Link
                href={getCityServicePath("pool-leak-detection", "cedar-park")}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                Pool leak detection in Cedar Park
              </Link>
              {", "}
              <Link
                href={getCityServicePath("pool-leak-detection", "austin")}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                Pool leak detection in Austin
              </Link>
              {", "}
              <Link
                href={getCityServicePath("pool-leak-detection", "georgetown")}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                Pool leak detection in Georgetown
              </Link>
              {", or "}
              <Link
                href={getCityServicePath("pool-leak-detection", "round-rock")}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                Pool leak detection in Round Rock
              </Link>
              .
            </p>
          ) : (
            <p className="mt-8 text-center text-sm text-slate-600">
              Serving {city.name} from our Leander shop. See all{" "}
              <Link
                href="/services/pool-leak-detection"
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                Greater Austin pool leak detection & repair
              </Link>
              {" · "}
              <Link
                href={getCityServicePath("pool-equipment-repair", city.slug)}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                equipment repair in {city.name}
              </Link>
              {" · "}
              <Link
                href={getCityServicePath("pool-renovations", city.slug)}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                pool replaster in {city.name}
              </Link>
              .
            </p>
          )}
        </Container>
      </Section>

      {city ? null : (
        <Section>
          <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <SectionHeading
                eyebrow="How we find leaks"
                title={leakDetectionCertification.title}
                description={leakDetectionCertification.description}
                align="left"
              />
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {leakDetectionEquipmentBrands}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {leakDetectionPhilosophy}
              </p>
            </div>

            <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Detection methods we use in {areaLabel}
              </h3>
              <ul className="mt-4 space-y-4">
                {leakDetectionTools.map((tool) => (
                  <li key={tool.title}>
                    <p className="font-medium text-slate-900">{tool.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {tool.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>
      )}

      <Section muted>
        <Container className="max-w-3xl">
          <div id="leak-guarantee" className="scroll-mt-28">
            <SectionHeading
              eyebrow="Guarantee & warranties"
              title={pricing.leakDetection.warrantiesHeading}
              description={
                city
                  ? pricing.leakDetection.warrantiesShortSummary
                  : pricing.leakDetection.warrantiesSummary
              }
            />
            <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {pricing.leakDetection.guaranteeHeading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pricing.leakDetection.residentialGuaranteeDetail}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  {pricing.leakDetection.commercialNote}{" "}
                  {pricing.leakDetection.partnerNote}
                </p>
              </div>
              {!city ? (
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Leak detection and repair warranties
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pricing.leakDetection.warrantiesSummary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    This is separate from Our Leak Detection Guarantee (the locate
                    guarantee). Not every repair type receives a one-year warranty —
                    underground swimming pool plumbing repairs are the workmanship
                    coverage described here.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      {city ? null : (
        <>
          <TeamSection
            members={specialists}
            eyebrow="Your leak specialists"
            title="Named technicians on every leak detection and repair"
            description="Danielle leads leak detection, electrical, and equipment work as our RAIL-certified Installer of Record — so you know who's showing up."
          />
          <LeakRenoBridge from="leak" />
        </>
      )}

      <Section muted>
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Pool leak detection & repair FAQ"
            title={
              city
                ? `Common pool leak detection and repair questions in ${city.name}`
                : "Common pool leak detection and repair questions in Austin"
            }
          />
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {faqs.map((item) => (
              <div key={item.question} className="px-5 py-5 sm:px-6">
                <h3 className="font-semibold text-slate-900">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Not sure if it is a leak or evaporation?{" "}
            <Link
              href="/resources/pool-leak-or-evaporation"
              className="font-medium text-brand-700 hover:text-brand-800"
            >
              Read how we tell the difference
            </Link>
            .
          </p>
        </Container>
      </Section>
    </>
  );
}
