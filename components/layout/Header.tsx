import Link from "next/link";
import { PhoneLink } from "@/components/layout/PhoneLink";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SmsChatAvailability } from "@/components/layout/SmsChatAvailability";
import { TextLink } from "@/components/layout/TextLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/services/pool-renovations", label: "Renovations" },
  { href: "/services/pool-leak-detection", label: "Leak Detection & Repair" },
  { href: "/gallery", label: "Gallery" },
  { href: "/areas", label: "Areas" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <Container>
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 md:flex md:h-[9.5rem] md:justify-between">
          <Logo size="header" className="col-start-1 row-start-1" />

          <nav className="hidden items-center md:flex md:gap-2 lg:gap-4 xl:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="shrink-0 text-sm font-medium text-slate-600 transition-colors hover:text-brand-700"
              >
                {link.label === "Leak Detection & Repair" ? (
                  <span className="block text-center leading-tight">
                    Leak Detection
                    <span className="block">&amp; Repair</span>
                  </span>
                ) : (
                  link.label
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <PhoneLink variant="secondary" size="sm" showIcon />
            <div className="hidden lg:contents">
              <SmsChatAvailability>
                <TextLink variant="secondary" size="sm" showIcon />
              </SmsChatAvailability>
            </div>
            <Button href="/contact" size="sm" className="max-xl:hidden">
              Request Service
            </Button>
          </div>

          <MobileMenu navLinks={navLinks} />
        </div>
      </Container>
    </header>
  );
}
