"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/home";
import { Logo } from "@/components/ui/Logo";
import { GlassButton } from "@/components/ui/GlassButton";
import GlassSurface from "@/components/ui/GlassSurface";
import { SlidingGlassNav } from "@/components/layout/SlidingGlassNav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [activeHref, setActiveHref] = useState("/");
  // On routes other than the homepage, the matching nav item is active (e.g. /work → Work); hash tracking is homepage-only.
  const currentHref = pathname === "/" ? activeHref : pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.location.pathname === "/" && window.scrollY < 200 && !window.location.hash) {
        setActiveHref("/");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateActiveFromHash = () => {
      const hash = window.location.hash;
      if (hash) {
        setActiveHref(`/${hash}`);
      }
    };
    updateActiveFromHash();
    window.addEventListener("hashchange", updateActiveFromHash);
    return () => window.removeEventListener("hashchange", updateActiveFromHash);
  }, []);

  // Mobile menu: lock scroll, Escape closes, focus stays inside, focus returns to the toggle.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const menu = menuRef.current;
    document.body.style.overflow = "hidden";
    menu?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab" || !menu || !toggle) return;
      const items = [toggle, ...menu.querySelectorAll<HTMLElement>("a")];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      {/* Glass pill. Height comes from the nav (40/48px) + GlassSurface's 8px inner padding = 56/64px.
          Tint deepens once scrolled so links stay legible over page content. */}
      <GlassSurface
        width="100%"
        height="auto"
        borderRadius={32}
        distortionScale={-180}
        displace={0.5}
        backgroundOpacity={solid ? 0.65 : 0.1}
        className="z-10 mx-auto max-w-[1040px]"
      >
        <nav
          aria-label="Primary"
          className="flex h-10 w-full items-center justify-between gap-6 pl-3 md:h-12 md:pl-4"
        >
          <Logo />

          {/* Single Shared Sliding Liquid Glass Navigation Indicator */}
          <SlidingGlassNav
            items={navItems.filter((item) => item.label !== "Contact")}
            activeHref={currentHref}
            onNavigate={(href) => setActiveHref(href)}
          />

          <div className="flex items-center gap-2">
            <GlassButton
              href="/#contact"
              size="sm"
              variant="yellow"
              className="hidden sm:inline-flex"
              onClick={() => setActiveHref("/#contact")}
            >
              Get in Touch
            </GlassButton>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="liquid-bubble liquid-bubble-icon grid h-10 w-10 place-items-center lg:hidden"
            >
              <span aria-hidden className="relative z-10 block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-5 bg-white transition-transform duration-300 ease-[var(--ease-interactive)]",
                    open && "translate-y-1.5 rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-5 bg-white transition-transform duration-300 ease-[var(--ease-interactive)]",
                    open && "-translate-y-1.5 -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </GlassSurface>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="fixed inset-0 overflow-y-auto bg-wa-black px-5 pb-10 pt-24 lg:hidden"
      >
        <ul className="flex flex-col border-t border-line">
          {navItems.map((item) => (
            <li key={item.label} className="border-b border-line">
              <Link
                href={item.href}
                onClick={() => {
                  setActiveHref(item.href);
                  setOpen(false);
                }}
                aria-current={currentHref === item.href ? "page" : undefined}
                className="flex items-baseline justify-between py-4 font-display text-[clamp(2rem,9vw,3rem)] font-semibold leading-none tracking-[-0.03em] aria-[current=page]:text-wa-yellow"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
