import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllServiceSlugs,
  getServiceBySlug,
} from "@/content/services";
import { equipmentSeo } from "@/content/equipment-seo";
import { inspectionSeo } from "@/content/inspections";
import { leakDetectionSeo } from "@/content/leak-detection";
import { renovationSeo } from "@/content/renovations";
import { site } from "@/content/site";
import { ServicePageContent } from "@/components/services/ServicePageContent";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  const title =
    slug === "pool-renovations"
      ? renovationSeo.title
      : slug === "pool-leak-detection"
        ? { absolute: leakDetectionSeo.titleAbsolute }
        : slug === "pool-equipment-repair"
          ? { absolute: equipmentSeo.titleAbsolute }
          : slug === "pool-inspections"
            ? inspectionSeo.title
            : service.title;

  const titleForSocial =
    typeof title === "string"
      ? title
      : slug === "pool-equipment-repair"
        ? equipmentSeo.titleAbsolute
        : leakDetectionSeo.titleAbsolute;

  const canonical = `${site.urls.site}/services/${slug}`;

  return {
    title,
    description: service.metaDescription,
    keywords: slug === "pool-renovations"
      ? [
          "pool replaster Austin TX",
          "pool resurfacing Austin TX",
          "pool replastering Austin TX",
          "pool renovation Austin",
          "PebbleTec Austin",
          "pool remodel Central Texas",
        ]
      : slug === "pool-leak-detection"
        ? [...leakDetectionSeo.keywords]
      : slug === "pool-inspections"
        ? [
            "pool inspection near me",
            "pool inspection companies",
            "certified pool inspection Austin",
            "pool inspection Austin TX",
          ]
        : slug === "pool-equipment-repair"
          ? [...equipmentSeo.keywords]
          : undefined,
    alternates: {
      canonical,
    },
    openGraph: {
      title: titleForSocial.includes(site.name)
        ? titleForSocial
        : `${titleForSocial} | ${site.name}`,
      description: service.metaDescription,
      url: canonical,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: titleForSocial.includes(site.name)
        ? titleForSocial
        : `${titleForSocial} | ${site.name}`,
      description: service.metaDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServicePageContent service={service} />;
}
