"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { CornerSpiderWeb, ComicBurst } from "@/components/svg/SpiderWebs";
import { SpiderManHanging } from "@/components/svg/SpiderManHero";
import {
  ComicHalftoneOverlay,
  FloatingParticles,
} from "@/components/effects/ParticlesAndHalftone";
import { soundEngine } from "@/lib/soundEngine";

gsap.registerPlugin(ScrollTrigger);

export function SpiderManEntrance() {
  const sectionRef = useRef<HTMLElement>(null);
  const spideyRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const websRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      // Corner webs animate in
      tl.fromTo(
        websRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }
      )
        // Spider-Man swings down from the top on his web
        .fromTo(
          spideyRef.current,
          { y: -340, rotation: -14, scale: 0.85, opacity: 0 },
          {
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 1.25,
            ease: "elastic.out(1, 0.58)",
          },
          "-=0.45"
        )
        // Comic-book impact burst
        .fromTo(
          burstRef.current,
          { scale: 0, rotation: -25, opacity: 0 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.55,
            ease: "back.out(2)",
          },
          "-=0.75"
        )
        // "HEY THERE, SUPERHERO!"
        .fromTo(
          headlineRef.current,
          { y: 40, scale: 0.85, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: "back.out(1.5)",
          },
          "-=0.3"
        )
        // "WE HAVE A SPECIAL MISSION FOR YOU!"
        .fromTo(
          sublineRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
          "-=0.2"
        );

      // Gentle upside-down pendulum sway
      gsap.to(spideyRef.current, {
        rotation: 4,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.5,
      });

      // Subtle parallax on scroll
      gsap.to(spideyRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleHeroTap = () => {
    soundEngine.playWebSwing();
    if (spideyRef.current) {
      gsap.fromTo(
        spideyRef.current,
        { rotation: -8, scale: 1.06 },
        { rotation: 0, scale: 1, duration: 0.7, ease: "elastic.out(1, 0.5)" }
      );
    }
  };

  return (
    <section
      id="scene-entrance"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-spidey-radial px-4 pt-0 pb-12"
    >
      <ComicHalftoneOverlay opacity={0.25} />
      <FloatingParticles />

      {/* Corner Spider Webs */}
      <div ref={websRef} className="pointer-events-none absolute inset-0">
        <CornerSpiderWeb
          position="top-left"
          className="absolute top-0 left-0 h-40 w-40 sm:h-60 sm:w-60"
          opacity={0.45}
        />
        <CornerSpiderWeb
          position="top-right"
          className="absolute top-0 right-0 h-40 w-40 sm:h-60 sm:w-60"
          opacity={0.45}
        />
        <CornerSpiderWeb
          position="bottom-left"
          className="absolute bottom-0 left-0 h-32 w-32 sm:h-44 sm:w-44"
          opacity={0.28}
        />
        <CornerSpiderWeb
          position="bottom-right"
          className="absolute bottom-0 right-0 h-32 w-32 sm:h-44 sm:w-44"
          opacity={0.28}
        />
      </div>

      {/* Hanging Spider-Man + Comic Impact Burst */}
      <div className="relative z-10 flex flex-col items-center">
        <div
          ref={burstRef}
          className="pointer-events-none absolute top-24 sm:top-28 -z-10 opacity-85"
        >
          <ComicBurst className="h-64 w-64 sm:h-80 sm:w-80 opacity-30" color="#E62429" />
        </div>

        <div
          ref={spideyRef}
          onClick={handleHeroTap}
          title="Tap Spider-Man!"
          className="origin-top cursor-pointer transition-transform active:scale-95"
        >
          <SpiderManHanging className="h-64 w-48 sm:h-80 sm:w-60" />
        </div>
      </div>

      {/* Announcement Copy */}
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="mb-3 inline-block rounded-lg border-2 border-black bg-amber-400 px-3 py-1 font-comic text-sm sm:text-base tracking-widest text-black comic-shadow">
          THWIP! INCOMING TRANSMISSION
        </div>

        <h2
          ref={headlineRef}
          className="font-comic comic-text-shadow text-5xl sm:text-7xl md:text-8xl tracking-wide text-white"
        >
          WE ARE READY TO CELEBRATE
        </h2>

        {/* <p
          ref={sublineRef}
          className="font-comic comic-text-shadow mt-3 text-2xl sm:text-4xl tracking-wider text-amber-300"
        >
          WE HAVE A SPECIAL MISSION FOR YOU!
        </p> */}

        <a
          href="#scene-birthday-boy"
          className="mt-8 inline-flex flex-col items-center gap-1 text-xs font-semibold tracking-widest text-white/80 uppercase transition-colors hover:text-amber-300"
        >
          <span>Scroll to Reveal</span>
          <ChevronDown className="h-6 w-6 animate-bounce text-amber-300" />
        </a>
      </div>
    </section>
  );
}
