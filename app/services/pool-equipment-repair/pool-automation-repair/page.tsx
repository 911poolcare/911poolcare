import type { Metadata } from "next";
import { equipmentSpecialtyPages } from "@/content/equipment-seo";
import { site } from "@/content/site";
import { EquipmentSpecialtyPage } from "@/components/services/EquipmentSpecialtyPage";

const page = equipmentSpecialtyPages.automation;

export const metadata: Metadata = {
  title: { absolute: page.titleAbsolute },
  description: page.metaDescription,
  alternates: {
    canonical: `${site.urls.site}${page.path}`,
  },
  openGraph: {
    title: page.titleAbsolute,
    description: page.metaDescription,
    url: `${site.urls.site}${page.path}`,
  },
  twitter: {
    card: "summary_large_image",
    title: page.titleAbsolute,
    description: page.metaDescription,
  },
};

export default function PoolAutomationRepairPage() {
  return <EquipmentSpecialtyPage specialtyId="automation" />;
}
