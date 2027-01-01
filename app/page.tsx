import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { HeroLcpPreload } from "@/components/home/HeroLcpPreload";
import { Hero } from "@/components/home/Hero";
import { poolCareOffering } from "@/content/service-offering";
import { defaultOpenGraphImage } from "@/content/og-images";
import { site } from "@/content/site";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ServiceAreaChips } from "@/components/home/ServiceAreaChips";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { homepageFaqs } from "@/content/trust";

const Testimonials = dynamic(() =>
  import("@/components/home/Testimonials").then((module) => ({
    default: module.Testimonials,
  })),
);

const FAQ = dynamic(() =>
  import("@/components/home/FAQ").then((module) => ({
    default: module.FAQ,
  })),
);

const ContactSection = dynamic(() =>
  import("@/components/home/ContactSection").then((module) => ({
    default: module.ContactSection,
  })),
);

const homeTitle = `Pool Repair Austin TX | Leak Detection & Repair | ${site.name}`;

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: poolCareOffering.metaDescription,
  keywords: [
    "pool repair Austin TX",
    "pool leak detection & repair",
    "pool equipment repair",
    "pool renovation",
    "pool inspection",
    "Central Texas pool repair",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: site.urls.site,
  },
  openGraph: {
    title: homeTitle,
    description: poolCareOffering.metaDescription,
    url: site.urls.site,
    images: [defaultOpenGraphImage],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroLcpPreload />
      <FaqJsonLd items={homepageFaqs} />
      <Hero />
      <ServicesPreview />
      <Testimonials />
      <ServiceAreaChips />
      <FAQ items={homepageFaqs} />
      <ContactSection />
    </>
  );
}
