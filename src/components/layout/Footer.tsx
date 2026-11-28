import Link from "next/link";
import type { ReactNode } from "react";
import { contact, footer, navItems, services } from "@/data/home";
import { Logo } from "@/components/ui/Logo";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="type-label mb-5 font-normal text-white/45">{title}</h3>
      {children}
    </div>
  );
}

const linkClass = "link-underline text-white/80 transition-colors duration-200 hover:text-white";

export function Footer() {
  return (
    <footer className="border-t border-line pt-16 md:pt-24">
      <div className="frame grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-[34ch] text-white/70">
            {footer.statement ?? <span className="pending">[Brand statement pending]</span>}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:col-span-8">
          <Column title="Navigate">
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Column>
          <Column title="Services">
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={s.href} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Column>
          <Column title="Contact">
            <ul className="space-y-2.5 text-white/80">
              <li>{contact.email ?? <span className="pending">[Email pending]</span>}</li>
              <li>{contact.phone ?? <span className="pending">[Phone pending]</span>}</li>
            </ul>
          </Column>
          <Column title="Social">
            {footer.socials.length ? (
              <ul className="space-y-2.5">
                {footer.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className={linkClass} rel="noopener noreferrer" target="_blank">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pending">[Social links pending]</p>
            )}
          </Column>
        </div>
      </div>

      {/* Oversized wordmark closes the page */}
      <div className="frame mt-20 overflow-hidden md:mt-32" aria-hidden>
        <p className="select-none whitespace-nowrap font-display text-[clamp(3.25rem,16.5vw,20rem)] font-semibold uppercase leading-[0.8] tracking-[-0.05em] text-white/[0.07]">
          WideAngle
        </p>
      </div>

      <div className="frame type-label flex flex-col gap-2 border-t border-line py-6 text-white/45 sm:flex-row sm:justify-between">
        <span>© WideAngle Media and Technologies</span>
        <span>Media · Technology · Innovation · Community</span>
      </div>
    </footer>
  );
}
