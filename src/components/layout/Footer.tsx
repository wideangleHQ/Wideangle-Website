import Link from "next/link";
import type { ReactNode } from "react";
import { contact, footer, navItems } from "@/data/home";
import { consultCtoUrl, whatsAppUrl } from "@/config/contact";
import { Logo } from "@/components/ui/Logo";
import { GlassButton } from "@/components/ui/GlassButton";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import { cn } from "@/lib/utils";

const linkClass = "text-white/70 transition-colors duration-200 hover:text-wa-yellow focus-visible:text-wa-yellow";

function Column({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="type-label mb-4 text-white/40">{title}</h2>
      {children}
    </div>
  );
}

const footerNav = navItems.filter((item) => item.label !== "Contact");

/* Direct contact: only verified details. Email and socials appear once they are set in data/home.ts. */
const contactLinks = [
  { label: "WhatsApp", href: whatsAppUrl },
  { label: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
  ...(contact.email ? [{ label: contact.email, href: `mailto:${contact.email}` }] : []),
  ...footer.socials,
];

/**
 * Compact close: brand, navigation, direct contact and one primary action, then a quiet copyright row.
 * Sits on the dark cube field. `id="contact"` keeps the header/hero "Get in Touch" anchors working.
 */
export function Footer({ className }: { className?: string }) {
  return (
    <footer
      id="contact"
      className={cn("relative isolate overflow-hidden bg-wa-black pt-16 lg:max-h-[80svh] lg:pt-20", className)}
    >
      {/* Dark cube field, faded toward the top so it blends into the page and stays behind the content. */}
      <BackgroundCubesGrid className="-z-10 [mask-image:linear-gradient(to_bottom,transparent,#000_55%)]" />

      <div className="frame grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-6">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo />
          {footer.statement && <p className="mt-5 max-w-xs text-sm text-white/55">{footer.statement}</p>}
        </div>

        <Column title="Navigation" className="lg:col-span-2 lg:col-start-6">
          <ul className="space-y-2">
            {footerNav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Column>

        <Column title="Contact" className="lg:col-span-2">
          <ul className="space-y-2">
            {contactLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className={cn(linkClass, "whitespace-nowrap")}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Column>

        <div className="sm:col-span-2 lg:col-span-3 lg:col-start-10 lg:justify-self-end">
          <GlassButton href={consultCtoUrl} variant="yellow" className="w-full sm:w-auto">
            Contact Us
          </GlassButton>
        </div>
      </div>

      <div className="frame mt-14 lg:mt-20">
        <p className="border-t border-white/10 py-6 text-sm text-white/40">
          &copy; <CurrentYear /> WideAngle
        </p>
      </div>
    </footer>
  );
}
