import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { City } from "@/content/cities";
import { equipmentBrands } from "@/content/equipment";
import {
  equipmentHubFaqs,
  equipmentRepairVsReplace,
  equipmentServiceCategories,
  equipmentServiceProcess,
  equipmentSpecialtyPaths,
  pentairWarrantyStation,
} from "@/content/equipment-seo";
import { pricing } from "@/content/pricing";
import { getTeamForService } from "@/content/team";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { TeamSection } from "@/components/team/TeamSection";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCityServicePath } from "@/lib/local-seo";

type EquipmentPageExtrasProps = {
  city?: City;
};

export function EquipmentPageExtras({ city }: EquipmentPageExtrasProps) {
  const areaLabel = city ? `${city.name} and surrounding areas` : "Greater Austin";
  const specialists = getTeamForService("pool-equipment-repair");

  return (
    <>
      <FaqJsonLd items={equipmentHubFaqs} />

      <Section muted>
        <Container>
          <SectionHeading
            eyebrow="Equipment we service"
            title="Swimming Pool Equipment We Repair & Replace"
            description={`Clear categories for the problems homeowners actually call about across ${areaLabel}.`}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {equipmentServiceCategories.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-brand-200 bg-white p-5 shadow-sm"
              >
                <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                {"href" in item && item.href ? (
                  <Link
                    href={item.href}
                    className="mt-3 inline-block text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Learn more →
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
          {!city ? (
            <p className="mt-8 text-center text-sm text-slate-600">
              Looking for a local page?{" "}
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
              {", or "}
              <Link
                href={getCityServicePath("pool-equipment-repair", "round-rock")}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                Round Rock
              </Link>
              {" equipment repair."}
            </p>
          ) : (
            <p className="mt-8 text-center text-sm text-slate-600">
              Serving {city.name} from our Leander shop. See{" "}
              <Link
                href="/services/pool-equipment-repair"
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                Greater Austin pool equipment repair
              </Link>
              {" · "}
              <Link
                href={equipmentSpecialtyPaths.pump}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                pool pump repair
              </Link>
              {" · "}
              <Link
                href={equipmentSpecialtyPaths.heater}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                pool heater repair
              </Link>
              {" · "}
              <Link
                href={equipmentSpecialtyPaths.automation}
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                pool automation repair
              </Link>
              .
            </p>
          )}
        </Container>
      </Section>

      {city ? (
        <Section>
          <Container className="max-w-3xl text-center">
            <SectionHeading
              eyebrow="Our process"
              title={`Equipment repair in ${city.name}`}
              description={`Standard diagnostics are $${pricing.equipment.diagnosticFee}, with a $${pricing.equipment.repairCredit} credit toward approved repairs. The full diagnostic process, brand notes, and crew details are on the main equipment page.`}
            />
            <p className="mt-2 text-sm text-slate-600">
              <Link
                href="/services/pool-equipment-repair"
                className="font-semibold text-brand-700 hover:text-brand-800"
              >
                See the full equipment repair process →
              </Link>
            </p>
          </Container>
        </Section>
      ) : (
        <>
          <Section>
            <Container>
              <SectionHeading
                eyebrow="Our process"
                title="How equipment diagnostics and repairs work"
                description="A clear path from the first call to approved repair — including the $50 credit toward approved work after a standard diagnostic."
              />
              <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                {equipmentServiceProcess.map((step) => (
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

          <Section muted>
            <Container className="max-w-3xl">
              <SectionHeading
                eyebrow="Honest recommendations"
                title={equipmentRepairVsReplace.title}
              />
              <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                {equipmentRepairVsReplace.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-slate-700">
                    {paragraph}
                  </p>
                ))}
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {equipmentRepairVsReplace.factors.map((factor) => (
                    <li key={factor} className="flex gap-2 text-sm text-slate-700">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                        aria-hidden
                      />
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </Section>

          <Section>
            <Container>
              <SectionHeading
                eyebrow="Brands we service"
                title={`Pentair, Hayward, and Jandy equipment in ${areaLabel}`}
                description="Licensing comes first — then we diagnose the pad in front of us. We repair and replace common residential and commercial systems without pushing a replacement you do not need."
              />
              <ul className="flex flex-wrap justify-center gap-2">
                {equipmentBrands.map((brand) => (
                  <li
                    key={brand}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-200"
                  >
                    {brand}
                  </li>
                ))}
              </ul>
              <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
                {pentairWarrantyStation.description}
              </p>
            </Container>
          </Section>

          <TeamSection
            members={specialists}
            eyebrow="Your equipment specialists"
            title="Named technicians on equipment diagnostics and repairs"
            description="Danielle leads electrical and equipment work as our RAIL-certified Installer of Record — so you know who is showing up for heaters, lights, automation, and related pad repairs."
          />
        </>
      )}

      <Section muted>
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Equipment FAQ"
            title={
              city
                ? `Common equipment repair questions in ${city.name}`
                : "Common equipment repair questions in Greater Austin"
            }
          />
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {equipmentHubFaqs.map((item) => (
              <div key={item.question} className="px-5 py-5 sm:px-6">
                <h3 className="font-semibold text-slate-900">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Need pump, heater, or automation detail?{" "}
            <Link
              href={equipmentSpecialtyPaths.pump}
              className="font-medium text-brand-700 hover:text-brand-800"
            >
              Pool pump repair
            </Link>
            {" · "}
            <Link
              href={equipmentSpecialtyPaths.heater}
              className="font-medium text-brand-700 hover:text-brand-800"
            >
              Pool heater repair
            </Link>
            {" · "}
            <Link
              href={equipmentSpecialtyPaths.automation}
              className="font-medium text-brand-700 hover:text-brand-800"
            >
              Pool automation repair
            </Link>
            .
          </p>
          <p className="mt-3 text-center text-xs text-slate-500">
            Diagnostics are separate from the leak detection $
            {pricing.leakDetection.downPayment} service-call guarantee. Manufacturer
            warranties on new parts remain subject to manufacturer terms.
          </p>
        </Container>
      </Section>
    </>
  );
}
