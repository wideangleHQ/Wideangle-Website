import { PENDING, shop } from "@/data/home";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Chevron } from "@/components/ui/Chevron";

/** The one cream moment on the page: a deliberate break in the black rhythm. */
export function ShopTeaser() {
  return (
    <section id="shop" aria-labelledby="shop-title" className="section">
      <div className="frame">
        <div className="relative grid overflow-hidden rounded-[15px] bg-wa-cream text-wa-black md:grid-cols-12" data-reveal>
          <div className="flex flex-col p-6 sm:p-10 md:col-span-6 md:p-14 lg:p-20">
            <div className="type-label flex items-center gap-3">
              <span className="rounded-sm border border-wa-black px-2 py-1">Coming soon</span>
            </div>
            <p className="type-label mt-10 text-wa-black/60 md:mt-16">{shop.eyebrow}</p>
            <h2 id="shop-title" className="type-section mt-3 max-w-[14ch]">
              {shop.headline ?? <span className="text-wa-black/40">{PENDING.headline}</span>}
            </h2>
            <p className="mt-6 max-w-[40ch] text-wa-black/70">
              {shop.description ?? <span className="italic">{PENDING.description}</span>}
            </p>
            <Chevron className="mt-auto hidden h-16 w-11 pt-12 text-wa-black md:block" strokeWidth={12} />
          </div>
          <div className="p-6 pt-0 sm:p-10 sm:pt-0 md:col-span-6 md:p-8 md:pl-0 lg:p-10 lg:pl-0">
            <MediaPlaceholder ratio="4/3" tone="black" label="[Product image pending]" className="h-full md:aspect-auto md:min-h-[420px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
