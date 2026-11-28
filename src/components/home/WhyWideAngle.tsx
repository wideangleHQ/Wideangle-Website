import { valueCards, whyIntro } from "@/data/whyWideAngle";
import { ValueAccordion } from "@/components/home/why/ValueAccordion";

/** Why WideAngle: value proposition and proof points in one section (replaces "Journey in numbers"). */
export function WhyWideAngle() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="section lg:flex lg:min-h-svh lg:items-center lg:py-[clamp(5.75rem,12svh,8rem)]"
    >
      <div className="frame grid w-full gap-y-12 md:grid-cols-12 md:items-center md:gap-x-6">
        <div className="md:col-span-5 lg:col-span-4" data-reveal>
          <h2 id="why-title" className="type-section">
            {whyIntro.headline} <span className="text-wa-yellow">{whyIntro.emphasis}</span>
          </h2>
          <p className="type-lead mt-6 max-w-[40ch] text-white/75 lg:mt-8">{whyIntro.body}</p>
        </div>
        <div className="md:col-span-7 lg:col-span-8">
          <ValueAccordion cards={valueCards} />
        </div>
      </div>
    </section>
  );
}
