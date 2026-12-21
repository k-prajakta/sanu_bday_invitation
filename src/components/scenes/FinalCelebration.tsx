"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import { RotateCcw, PartyPopper } from "lucide-react";
import { ComicBurst, RadialWebOverlay } from "@/components/svg/SpiderWebs";
import { SpiderManSwinging } from "@/components/svg/SpiderManHero";
import {
  ComicHalftoneOverlay,
  FloatingParticles,
} from "@/components/effects/ParticlesAndHalftone";
import { INVITATION_CONFIG } from "@/config/invitation";
import { soundEngine } from "@/lib/soundEngine";

gsap.registerPlugin(ScrollTrigger);

interface FinalCelebrationProps {
  onReplay: () => void;
}

export function FinalCelebration({ onReplay }: FinalCelebrationProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const swingerRef = useRef<HTMLDivElement>(null);
  const fiveRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          once: true,
          onEnter: () => {
            soundEngine.playCelebration();
            try {
              confetti({
                particleCount: 70,
                spread: 95,
                origin: { y: 0.4 },
                colors: ["#FFD700", "#E62429", "#1046A3", "#FFFFFF"],
              });
            } catch {
              // Ignore confetti errors
            }
          },
        },
      });

      tl.fromTo(
        swingerRef.current,
        { x: 220, y: -60, opacity: 0 },
        { x: 0, y: 0, opacity: 1, duration: 1.0, ease: "power3.out" }
      )
        .fromTo(
          fiveRef.current,
          { scale: 0.3, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" },
          "-=0.5"
        )
        .fromTo(
          messageRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const triggerExtraConfetti = () => {
    soundEngine.playCelebration();
    try {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.55 },
        colors: ["#FFD700", "#E62429", "#1046A3", "#FFFFFF"],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="scene-celebration"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#2b0308] via-[#4a040b] to-[#081536] px-4 py-24 text-center"
    >
      <ComicHalftoneOverlay opacity={0.26} />
      <FloatingParticles />

      {/* Spreading Background Web */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <RadialWebOverlay
          className="h-[540px] w-[540px] sm:h-[820px] sm:w-[820px]"
          strokeColor="rgba(255,255,255,0.16)"
        />
      </div>

      {/* Swinging Spider-Man */}
      <div ref={swingerRef} className="relative z-10 mb-2">
        <SpiderManSwinging className="h-32 w-40 sm:h-44 sm:w-52 -scale-x-100" />
      </div>

      {/* Large Golden 5 */}
      <div
        ref={fiveRef}
        onClick={triggerExtraConfetti}
        title="Tap for confetti!"
        className="relative z-10 my-2 cursor-pointer select-none"
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10">
          <ComicBurst className="h-52 w-52 sm:h-64 sm:w-64 opacity-80" color="#1046A3" />
        </div>
        <span className="font-comic number-five-3d text-8xl sm:text-9xl leading-none">
          5
        </span>
      </div>

      {/* Final Message & Name */}
      <div ref={messageRef} className="relative z-10 mx-auto max-w-3xl">
        <h2 className="font-script gold-glow-text text-4xl sm:text-6xl font-bold">
          {INVITATION_CONFIG.birthdayBoyName}
        </h2>

        <p className="font-comic comic-text-shadow mt-6 text-2xl sm:text-4xl tracking-wide text-white">
          YOUR PRESENCE WILL MAKE OUR CELEBRATION EXTRA SPECIAL!
        </p>

        <p className="font-comic comic-text-shadow mt-4 text-3xl sm:text-5xl tracking-wider text-amber-300">
          GET READY!
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={triggerExtraConfetti}
            className="comic-shadow inline-flex items-center gap-2 rounded-full border-2 border-black bg-gradient-to-r from-red-500 to-red-700 px-7 py-3.5 font-comic text-xl tracking-wider text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <PartyPopper className="h-5 w-5 text-amber-300" />
            <span>CELEBRATE!</span>
          </button>

          {/* <button
            type="button"
            onClick={onReplay}
            className="comic-shadow inline-flex items-center gap-2 rounded-full border-2 border-black bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 px-7 py-3.5 font-comic text-xl tracking-wider text-black transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <RotateCcw className="h-5 w-5" />
            <span>REPLAY INVITATION</span>
          </button> */}
        </div>
      </div>
    </section>
  );
}
