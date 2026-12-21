"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Shield } from "lucide-react";
import { CornerSpiderWeb } from "@/components/svg/SpiderWebs";
import {
  ComicHalftoneOverlay,
  FloatingParticles,
} from "@/components/effects/ParticlesAndHalftone";
import { INVITATION_CONFIG } from "@/config/invitation";

gsap.registerPlugin(ScrollTrigger);

export function PhotoShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { scale: 0.84, y: 40, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-hero-photo"
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#2b0308] via-[#0c2152] to-[#3b050b] px-4 py-20"
    >
      <ComicHalftoneOverlay opacity={0.2} />
      <FloatingParticles />

      <div className="relative z-10 mb-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-black/50 px-4 py-1 text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
          <Shield className="h-3.5 w-3.5" />
          Birthday Superhero Spotlight
        </span>
        <h2 className="font-comic comic-text-shadow mt-3 text-4xl sm:text-5xl text-white">
          MEET OUR BIRTHDAY HERO!
        </h2>
      </div>

      {/* Red-and-Blue Superhero Transformation Frame */}
      <div
        ref={frameRef}
        className="relative z-10 mx-auto w-full max-w-sm sm:max-w-md rounded-3xl border-4 border-black bg-gradient-to-br from-[#E62429] via-[#7f0915] to-[#1046A3] p-3 comic-shadow-lg"
      >
        {/* Animated glowing aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-r from-red-500 via-amber-400 to-blue-600 opacity-50 blur-xl animate-pulse"
        />

        {/* Corner Webs inside frame */}
        <CornerSpiderWeb
          position="top-left"
          className="absolute top-1 left-1 z-20 h-20 w-20"
          opacity={0.55}
        />
        <CornerSpiderWeb
          position="bottom-right"
          className="absolute bottom-1 right-1 z-20 h-20 w-20"
          opacity={0.55}
        />

        <div className="relative overflow-hidden rounded-2xl border-2 border-amber-300/80 bg-[#090d24]">
          {/* Plain <img> ensures seamless swapping with any local photo in public/images/ */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={INVITATION_CONFIG.birthdayBoyPhotoSrc}
            alt={INVITATION_CONFIG.birthdayBoyPhotoAlt}
            className="h-auto w-full object-cover"
          />

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-4 text-center">
            <p className="font-script gold-glow-text text-2xl sm:text-3xl font-bold">
              Sanjeet Manish Kawale
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-amber-200 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Turning 5 &amp; Ready to Swing!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
