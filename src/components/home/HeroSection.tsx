import { hero } from "@/data/home";
import { GlassButton } from "@/components/ui/GlassButton";
import { MoltenMetal } from "@/components/3d/MoltenMetal";
import GlassSurface from "@/components/ui/GlassSurface";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden pb-16 pt-32 md:pt-36 hero-fit"
    >
      {/* Background: static CSS light is the fallback (no WebGL / before first frame) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-wa-black [background-image:radial-gradient(60%_55%_at_0%_0%,rgba(249,115,22,0.3),transparent_70%),radial-gradient(60%_55%_at_100%_100%,rgba(234,179,8,0.3),transparent_70%)]"
      >
        <MoltenMetal
          colors={["#f97316", "#eab308"]}
          coreColor="#FFFFFF"
          speed={0.5}
          dpr={1}
          scale={5.6}
          detail={3.1}
          glow={1.8}
          thickness={1.14}
          haze={0.66}
          mouseInteraction
          flareOnClick
          lightMode={false}
          swirl={0.65}
          turbulence={0.29}
          brightness={1.1}
          colorMode="molten"
          rotation={27}
          offsetX={0}
          offsetY={-0.01}
          grain={0.075}
          opacity={1}
          drift={0.51}
          intro
          mouseStrength={0.24}
          paused={false}
        />
        {/* Hand-off into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-wa-black sm:h-32" />
      </div>

      <div className="frame flex flex-col items-center text-center">
        <div className="hero-rise">
          <GlassSurface
            width="auto"
            height="auto"
            borderRadius={999}
            distortionScale={-180}
            displace={0.5}
            backgroundOpacity={0.1}
          >
            <p className="flex items-center gap-2.5 px-2">
              <span
                aria-hidden
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-wa-yellow shadow-[0_0_8px_rgba(255,246,0,0.8)]"
              />
              <span className="type-label text-white/85">{hero.eyebrow}</span>
            </p>
          </GlassSurface>
        </div>

        <h1
          id="hero-title"
          className="hero-fit-title mt-8 font-display text-[clamp(2.25rem,0.6rem+7.6vw,8rem)] font-semibold leading-[0.95] tracking-[-0.035em] md:mt-10"
        >
          <span className="hero-rise block" style={{ ["--i" as string]: 1 }}>
            {hero.line1}
          </span>
          <span
            className="hero-rise block text-wa-yellow"
            style={{ ["--i" as string]: 2 }}
          >
            {hero.line2}
          </span>
        </h1>

        <p
          className="hero-rise hero-fit-lead type-lead mt-7 max-w-[46ch] text-white/65 md:mt-9"
          style={{ ["--i" as string]: 3 }}
        >
          {hero.description}
        </p>

        <div
          className="hero-rise hero-fit-ctas mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center md:mt-11"
          style={{ ["--i" as string]: 4 }}
        >
          <GlassButton href={hero.primaryCta.href} variant="yellow">
            {hero.primaryCta.label}
          </GlassButton>
          <GlassButton href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
