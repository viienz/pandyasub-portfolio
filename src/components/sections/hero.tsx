"use client";

import { Button } from "../ui/button";
import { FadeIn } from "../ui/fade-in";
import { Container } from "../ui/container";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-20">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f6f7eb0a_1px,transparent_1px),linear-gradient(to_bottom,#f6f7eb0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <Container className="relative flex flex-col">
        
        {/* Tagline */}
        <FadeIn delay={0.1} className="relative z-40 mb-4 md:mb-6">
          <span className="text-terracotta font-medium tracking-wider text-lg md:text-xl flex items-center gap-2 font-space">
            Hi, I'm Pandya Subarkah as a
          </span>
        </FadeIn>

        {/* Headline Line 1: Solid (Behind Photo) */}
        <FadeIn delay={0.2} direction="left" className="relative z-10">
          <h1 className="font-space font-bold uppercase leading-[0.9] tracking-tighter text-[16vw] md:text-[130px] lg:text-[160px] xl:text-[190px] text-ivory drop-shadow-xl m-0 p-0">
            SOFTWARE
          </h1>
        </FadeIn>
        
        {/* Headline Line 2: Outline (Behind Photo) */}
        <FadeIn delay={0.4} direction="right" className="relative z-20 -mt-2 md:-mt-6">
          <h1 className="font-space font-bold uppercase leading-[0.9] tracking-tighter text-[16vw] md:text-[130px] lg:text-[160px] xl:text-[190px] text-transparent [-webkit-text-stroke:2px_var(--color-ivory)] md:[-webkit-text-stroke:3px_var(--color-ivory)] m-0 p-0 ml-0 md:ml-32 lg:ml-48">
            DEVELOPER
          </h1>
        </FadeIn>

        {/* Photo - Cutout with transparent bg, flowing naturally on mobile, absolute on desktop */}
        <FadeIn 
          delay={0.6} 
          direction="up"
          className="relative md:absolute md:right-0 lg:right-12 md:bottom-0 lg:bottom-[-5%] md:top-auto w-[85%] sm:w-[70%] mx-auto md:w-[420px] lg:w-[500px] aspect-[4/5] z-30 mt-8 md:mt-0 pointer-events-none"
        >
          <div className="w-full h-full relative flex items-end">
            <Image
              src="/images/formal1.png"
              alt="Nuell - Software Developer"
              fill
              className="object-contain object-bottom drop-shadow-2xl"
              priority
            />
            {/* Subtle vignette/shadow to blend the bottom edge with Gunmetal background */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-gunmetal via-gunmetal/60 to-transparent z-10" />
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-gunmetal blur-2xl z-0" />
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


      </Container>
    </section>
  );
}
