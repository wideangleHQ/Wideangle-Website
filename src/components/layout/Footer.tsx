import Link from "next/link";
import type { ReactNode } from "react";
import { contact, footer, navItems } from "@/data/home";
import { consultCtoUrl, whatsAppUrl } from "@/config/contact";
import { Logo } from "@/components/ui/Logo";
import { GlassButton } from "@/components/ui/GlassButton";
import { CurrentYear } from "@/components/ui/CurrentYear";
import TextPressure from "@/components/ui/TextPressure";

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

/* Connect links: only verified destinations. Email and socials appear once they are set in data/home.ts. */
const connectLinks = [
  { label: "WhatsApp", href: whatsAppUrl },
  ...(contact.email ? [{ label: "Email", href: `mailto:${contact.email}` }] : []),
  ...footer.socials,
];

/**
 * Compact close (≤ 80svh on desktop): logo, navigation, connect links and one Contact Us action on top,
 * the interactive CONNECT pressure type at the bottom. `id="contact"` keeps the header/hero "Get in Touch" anchors working.
 */
export function Footer() {
  return (
    <footer id="contact" className="flex flex-col overflow-hidden bg-wa-black pt-14 lg:max-h-[80svh] lg:pt-[clamp(3rem,8svh,5rem)]">
      <div className="frame grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-6">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo />
          <p className="mt-5 text-sm text-white/40">
            &copy; <CurrentYear /> WideAngle
          </p>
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

        <Column title="Connect" className="lg:col-span-2">
          <ul className="space-y-2">
            {connectLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className={linkClass}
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

      {/* CONNECT: React Bits TextPressure with its own variable font (Roboto Flex: width, weight and italic axes),
          as supplied. Idle wave while the pointer is away, pressure under the pointer, ripple on click;
          the loop sleeps when settled or off-screen and the idle wave stops under reduced motion. */}
      <div className="frame mt-auto pb-[clamp(1rem,3svh,2rem)] pt-10 text-white lg:pt-[clamp(2rem,6svh,4rem)]">
        <TextPressure
          text="CONNECT"
          as="p"
          flex={true}
          alpha={false}
          stroke={false}
          width={true}
          weight={true}
          italic={true}
          radius={0.5}
          smoothing={0.5}
          idle="wave"
          idleSpeed={1}
          clickRipple={true}
          strokeColor="#eab308"
          strokeWidth={3}
          minFontSize={36}
          // 80% of the auto size keeps the whole footer inside 80svh on short laptops (1280×720); letters still span the width.
          sizeFactor={0.8}
          textColor="#FFFFFF"
        />
      </div>
    </footer>
  );
}
