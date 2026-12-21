"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crown } from "lucide-react";
import { RadialWebOverlay } from "@/components/svg/SpiderWebs";
import { SpiderManSwinging } from "@/components/svg/SpiderManHero";
import {
  ComicHalftoneOverlay,
  FloatingParticles,
} from "@/components/effects/ParticlesAndHalftone";
import { INVITATION_CONFIG } from "@/config/invitation";

gsap.registerPlugin(ScrollTrigger);

export function BirthdayBoyIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const shooterRef = useRef<HTMLDivElement>(null);
  const webSpreadRef = useRef<HTMLDivElement>(null);
  const princeRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  const nameChars = INVITATION_CONFIG.birthdayBoyName.split("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 68%",
          once: true,
        },
      });

      // Spider-Man shoots a web toward center
      tl.fromTo(
        shooterRef.current,
        { x: -120, y: -40, opacity: 0, scale: 0.75 },
        { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" }
      )
        // Web spreads across center
        .fromTo(
          webSpreadRef.current,
          { scale: 0.15, opacity: 0, rotation: -20 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 1.0,
            ease: "power3.out",
          },
          "-=0.4"
        )
        // "OUR LITTLE PRINCE"
        .fromTo(
          princeRef.current,
          { y: 26, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: "back.out(1.6)" },
          "-=0.5"
        );

      // Letter-by-letter golden name reveal
      if (nameRef.current) {
        const letters = nameRef.current.querySelectorAll(".name-char");
        tl.fromTo(
          letters,
          { opacity: 0, y: 22, scale: 0.7 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            stagger: 0.045,
            ease: "back.out(1.8)",
          },
          "-=0.2"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-birthday-boy"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#250307] via-[#0d1f4a] to-[#3b050b] px-4 py-20"
    >
      <ComicHalftoneOverlay opacity={0.22} />
      <FloatingParticles />

      {/* Red and Blue Cinematic Spotlight Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 25% 30%, rgba(230,36,41,0.42) 0%, transparent 50%), radial-gradient(circle at 75% 70%, rgba(29,99,220,0.45) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(255,215,0,0.14) 0%, transparent 45%)",
        }}
      />

      {/* Spreading Spider Web Transition */}
      <div
        ref={webSpreadRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <RadialWebOverlay
          className="h-[520px] w-[520px] sm:h-[760px] sm:w-[760px]"
          strokeColor="rgba(255,255,255,0.18)"
        />
      </div>

      {/* Spider-Man shooting web in top-left */}
      <div
        ref={shooterRef}
        className="pointer-events-none absolute top-6 left-2 sm:top-10 sm:left-12 z-10 opacity-90"
      >
        <SpiderManSwinging className="h-28 w-32 sm:h-40 sm:w-44" />
      </div>

      {/* Main Name Reveal Container with Animated Spider-Web Border */}
      <div className="relative z-10 mx-auto max-w-4xl rounded-3xl border-2 border-amber-400/60 bg-black/45 px-6 py-12 sm:px-14 sm:py-16 text-center backdrop-blur-md shadow-[0_0_60px_rgba(255,215,0,0.22)]">
        {/* Corner accents */}
        <div className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 rounded-full border-2 border-amber-300 bg-gradient-to-r from-red-700 via-red-600 to-blue-700 p-2.5 shadow-lg">
          <Crown className="h-6 w-6 text-amber-300" />
        </div>

        <div ref={princeRef} className="mb-4">
          <span className="font-comic comic-text-shadow text-2xl sm:text-4xl tracking-[0.22em] text-amber-300">
            {INVITATION_CONFIG.eyebrow}
          </span>
        </div>

        {/* Highlighted Cursive Name with Letter-by-Letter Reveal */}
        <h2
          ref={nameRef}
          aria-label={INVITATION_CONFIG.birthdayBoyName}
          className="font-script mt-2 flex flex-wrap justify-center gap-x-[0.28em] gap-y-1 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
        >
          {INVITATION_CONFIG.birthdayBoyName.split(" ").map((word, wIdx) => (
            <span key={wIdx} className="inline-flex whitespace-nowrap">
              {word.split("").map((char, cIdx) => (
                <span
                  key={`${wIdx}-${cIdx}`}
                  className="name-char gold-glow-text inline-block"
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <div className="mx-auto mt-6 h-1 w-40 rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-blue-500" />

        {/* Hidden accessibility text check */}
        <span className="sr-only">{nameChars.join("")}</span>
      </div>
    </section>
  );
}
