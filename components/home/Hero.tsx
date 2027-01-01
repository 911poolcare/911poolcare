import { Phone, MessageSquare } from "lucide-react";
import Link from "next/link";
import { poolCareOffering } from "@/content/service-offering";
import { siteHeroGallery } from "@/content/hero-images";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBadges } from "@/components/home/HeroBadges";
import { HeroImageRotator } from "@/components/home/HeroImageRotator";
import { TrustBar } from "@/components/home/TrustBar";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_50%)]" />

      <Container className="relative grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-200">
            Residential & Commercial · Austin & Central Texas
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {poolCareOffering.seoHeadline}
          </h1>
          <p className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">
            {poolCareOffering.headline}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-100 sm:text-xl">
            {poolCareOffering.subhead}
          </p>

          <HeroBadges />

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

          <p className="mt-5 text-sm text-brand-200">
            Serving Austin and surrounding areas · Based in Leander
            {" · "}
            <Link
              href="/areas"
              className="font-semibold text-white underline decoration-white/40 underline-offset-2 hover:decoration-white"
            >
              See service areas
            </Link>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <HeroImageRotator images={siteHeroGallery} />
        </div>
      </Container>

      <TrustBar />
    </section>
  );
}
