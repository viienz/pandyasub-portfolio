"use client";

import { Button } from "../ui/button";
import { FadeIn } from "../ui/fade-in";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-20">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f6f7eb0a_1px,transparent_1px),linear-gradient(to_bottom,#f6f7eb0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="container max-w-7xl mx-auto px-6 relative flex flex-col">
        
        {/* Tagline */}
        <FadeIn delay={0.1} className="relative z-40 mb-4 md:mb-6">
          <span className="text-terracotta font-medium tracking-wider text-lg md:text-xl flex items-center gap-2 font-space">
          Hi, I'm Nuell as a
          </span>
        </FadeIn>

        {/* Headline Line 1: Solid (Behind Photo) */}
        <FadeIn delay={0.2} direction="left" className="relative z-10">
          <h1 className="font-space font-bold uppercase leading-[0.9] tracking-tighter text-[16vw] md:text-[130px] lg:text-[160px] xl:text-[190px] text-ivory drop-shadow-xl m-0 p-0">
            SOFTWARE
          </h1>
        </FadeIn>
        
        {/* Headline Line 2: Outline (In Front of Photo) */}
        <FadeIn delay={0.4} direction="right" className="relative z-30 -mt-2 md:-mt-6">
          <h1 className="font-space font-bold uppercase leading-[0.9] tracking-tighter text-[16vw] md:text-[130px] lg:text-[160px] xl:text-[190px] text-transparent [-webkit-text-stroke:2px_var(--color-ivory)] md:[-webkit-text-stroke:3px_var(--color-ivory)] m-0 p-0 ml-0 md:ml-32 lg:ml-48">
            DEVELOPER
          </h1>
        </FadeIn>

        {/* Photo - Flow on mobile, Absolute on Desktop (Between Line 1 & Line 2) */}
        <FadeIn 
          delay={0.6} 
          direction="up"
          className="relative md:absolute md:right-6 lg:right-12 md:top-[5%] lg:top-0 w-full sm:w-[80%] mx-auto md:w-[380px] lg:w-[460px] aspect-[3/4] z-20 mt-8 md:mt-0 pointer-events-none"
        >
          <div className="w-full h-full rounded-3xl overflow-hidden border border-ivory/10 bg-gunmetal-light/30 relative shadow-2xl backdrop-blur-sm">
            <div className="absolute inset-0 flex items-center justify-center text-ivory/20 font-space text-lg">
              Portrait Placeholder
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-gunmetal via-transparent to-transparent opacity-80" />
          </div>
        </FadeIn>

        {/* Subtitle & Buttons */}
        <div className="relative z-40 mt-8 md:mt-12 max-w-lg">
          <FadeIn delay={0.8}>
            <p className="text-lg md:text-xl text-ivory/70 mb-10 leading-relaxed">
              with a strong interest in QA & Security. Based in Yogyakarta, Indonesia.
            </p>
          </FadeIn>
          
          <FadeIn delay={1.0} direction="up" className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary" href="#projects" className="w-full sm:w-auto">
              View Projects
            </Button>
            <Button variant="secondary" href="#contact" className="w-full sm:w-auto">
              Let's Talk
            </Button>
          </FadeIn>
        </div>


      </div>
    </section>
  );
}
