"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import { Star } from "lucide-react";
import { ComicBurst } from "@/components/svg/SpiderWebs";
import { SpiderManSwinging } from "@/components/svg/SpiderManHero";
import {
  ComicHalftoneOverlay,
  FloatingParticles,
} from "@/components/effects/ParticlesAndHalftone";
import { soundEngine } from "@/lib/soundEngine";

gsap.registerPlugin(ScrollTrigger);

export function BigAnnouncement() {
  const sectionRef = useRef<HTMLElement>(null);
  const swingerRef = useRef<HTMLDivElement>(null);
  const explosionRef = useRef<HTMLDivElement>(null);
  const turningRef = useRef<HTMLParagraphElement>(null);
  const fiveRef = useRef<HTMLDivElement>(null);
  const celebrateRef = useRef<HTMLParagraphElement>(null);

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
                particleCount: 55,
                spread: 75,
                origin: { y: 0.6 },
                colors: ["#FFD700", "#E62429", "#1046A3", "#FFFFFF"],
              });
            } catch {
              // Ignore confetti errors in non-canvas environments
            }
          },
        },
      });

      // Spider-Man swings across
      tl.fromTo(
        swingerRef.current,
        { x: -220, y: -90, rotation: -18, opacity: 0 },
        {
          x: 0,
          y: 0,
          rotation: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
        }
      )
        // Comic explosion behind 5!
        .fromTo(
          explosionRef.current,
          { scale: 0, rotation: -35, opacity: 0 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.65,
            ease: "back.out(2)",
          },
          "-=0.45"
        )
        // "IS TURNING"
        .fromTo(
          turningRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          "-=0.35"
        )
        // Huge Golden "5!" bounce
        .fromTo(
          fiveRef.current,
          { scale: 0.15, opacity: 0, rotation: -12 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.95,
            ease: "elastic.out(1, 0.45)",
          },
          "-=0.25"
        )
        // "LET'S CELEBRATE!"
        .fromTo(
          celebrateRef.current,
          { y: 28, scale: 0.85, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.6)" },
          "-=0.35"
        );

      // Gentle continuous pulse on number 5
      gsap.to(fiveRef.current, {
        y: -10,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.5,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-turning-five"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-spidey-radial px-4 py-20 text-center"
    >
      <ComicHalftoneOverlay opacity={0.28} />
      <FloatingParticles />

      {/* Swinging Spider-Man */}
      <div
        ref={swingerRef}
        className="pointer-events-none relative z-10 mb-2 flex justify-center"
      >
        <SpiderManSwinging className="h-36 w-44 sm:h-48 sm:w-56" />
      </div>

      {/* Main 5! Explosion Centerpiece */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Comic Explosion Burst */}
        <div
          ref={explosionRef}
          className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10"
        >
          <ComicBurst
            className="h-[310px] w-[310px] sm:h-[440px] sm:w-[440px] opacity-90"
            color="#E62429"
          />
        </div>

        <p
          ref={turningRef}
          className="font-comic comic-text-shadow text-3xl sm:text-5xl tracking-[0.18em] text-white"
        >
          IS TURNING
        </p>

        <div
          ref={fiveRef}
          className="relative my-2 flex items-center justify-center select-none"
        >
          <span className="font-comic number-five-3d text-[10rem] sm:text-[14rem] md:text-[16rem] leading-none">
            5!
          </span>
          <Star className="absolute -top-2 -right-6 h-10 w-10 fill-amber-300 text-amber-300 animate-pulse" />
          <Star className="absolute bottom-6 -left-8 h-8 w-8 fill-amber-300 text-amber-300 animate-pulse" />
        </div>

        <p
          ref={celebrateRef}
          className="comic-shadow mt-2 inline-block rounded-xl border-3 border-black bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 px-8 py-3 font-comic text-3xl sm:text-5xl tracking-wider text-black"
        >
          LET&apos;S CELEBRATE!
        </p>
      </div>
    </section>
  );
}
