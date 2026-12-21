"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Sparkles } from "lucide-react";
import { CornerSpiderWeb } from "@/components/svg/SpiderWebs";
import { SpiderManSilhouette } from "@/components/svg/SpiderManHero";
import {
  ComicHalftoneOverlay,
  FloatingParticles,
} from "@/components/effects/ParticlesAndHalftone";
import { soundEngine } from "@/lib/soundEngine";

interface EnvelopeOpeningProps {
  onOpenComplete: () => void;
}

export function EnvelopeOpening({ onOpenComplete }: EnvelopeOpeningProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const silhouetteRef = useRef<HTMLDivElement>(null);
  const webWrapRef = useRef<SVGSVGElement>(null);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Spider-Man silhouette swings in from top-right
      gsap.fromTo(
        silhouetteRef.current,
        { y: -140, x: 50, rotation: 18, opacity: 0 },
        {
          y: 0,
          x: 0,
          rotation: 0,
          opacity: 1,
          duration: 1.4,
          ease: "elastic.out(1, 0.65)",
          delay: 0.3,
        }
      );

      // Gentle swing idle loop for Spider-Man silhouette
      gsap.to(silhouetteRef.current, {
        rotation: 5,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.7,
      });

      // Envelope entrance
      gsap.fromTo(
        envelopeRef.current,
        { scale: 0.82, y: 36, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "back.out(1.4)",
        }
      );

      // Web wrapping around envelope
      if (webWrapRef.current) {
        const paths = webWrapRef.current.querySelectorAll("path, line");
        gsap.fromTo(
          paths,
          { opacity: 0, scale: 0.85 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: "power2.out",
            delay: 0.5,
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    soundEngine.playEnvelopeOpen();
    soundEngine.startBackgroundMusic();

    const tl = gsap.timeline({
      onComplete: () => {
        soundEngine.playWebSwing();
        onOpenComplete();
      },
    });

    // 0. Fade out header and button so they never overlap the rising card
    tl.to([headerRef.current, buttonRef.current], {
      opacity: 0,
      y: -12,
      duration: 0.3,
      ease: "power2.out",
    })
      // 1. Fade out wax seal and open flap smoothly behind the card
      .to(
        sealRef.current,
        {
          opacity: 0,
          scale: 0.6,
          duration: 0.25,
          ease: "power2.in",
        },
        "<"
      )
      .to(
        flapRef.current,
        {
          rotateX: 180,
          duration: 0.6,
          ease: "power3.inOut",
          transformOrigin: "top center",
        },
        "<"
      )
      .set(flapRef.current, { zIndex: 5 }, "-=0.25")
      // 2. Golden-red light shines from inside
      .to(
        lightRef.current,
        {
          opacity: 1,
          scale: 1.6,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.25"
      )
      // 3. Invitation card slides cleanly out above the pocket
      .to(
        cardRef.current,
        {
          y: -110,
          scale: 1.05,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(1.3)",
        },
        "-=0.3"
      )
      // 4. Camera zooms into the card & transitions out
      .to(containerRef.current, {
        scale: 1.55,
        opacity: 0,
        duration: 0.7,
        ease: "power3.in",
        delay: 0.3,
      });
  };

  return (
    <section
      ref={containerRef}
      aria-label="Invitation Envelope Opening"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-spidey-radial px-4 py-8"
    >
      <ComicHalftoneOverlay opacity={0.28} />
      <FloatingParticles />

      {/* Animated Corner Spider Webs */}
      <CornerSpiderWeb
        position="top-left"
        className="absolute top-0 left-0 h-36 w-36 sm:h-52 sm:w-52"
        opacity={0.4}
      />
      <CornerSpiderWeb
        position="top-right"
        className="absolute top-0 right-0 h-36 w-36 sm:h-52 sm:w-52"
        opacity={0.4}
      />
      <CornerSpiderWeb
        position="bottom-left"
        className="absolute bottom-0 left-0 h-32 w-32 sm:h-48 sm:w-48"
        opacity={0.3}
      />
      <CornerSpiderWeb
        position="bottom-right"
        className="absolute bottom-0 right-0 h-32 w-32 sm:h-48 sm:w-48"
        opacity={0.3}
      />

      {/* Swinging Spider-Man Silhouette at top */}
      <div
        ref={silhouetteRef}
        className="pointer-events-none absolute top-0 right-8 sm:right-20 z-20"
      >
        <SpiderManSilhouette className="h-28 w-28 sm:h-36 sm:w-36 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]" />
      </div>

      {/* Header Announcement */}
      <div ref={headerRef} className="relative z-20 mb-8 text-center">
        <span className="inline-block rounded-full border border-amber-400/50 bg-black/50 px-4 py-1 text-xs font-bold tracking-[0.22em] text-amber-300 uppercase backdrop-blur-sm">
          Top Secret Hero Dispatch
        </span>
        <h1 className="font-comic comic-text-shadow mt-3 text-3xl sm:text-5xl md:text-6xl tracking-wider text-white">
          A SPECIAL INVITATION FOR YOU!
        </h1>
      </div>

      {/* Center Premium Red Envelope */}
      <div
        ref={envelopeRef}
        className="relative z-20 flex flex-col items-center"
        style={{ perspective: "1200px" }}
      >
        <div
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleOpen();
          }}
          aria-label="Open your birthday invitation envelope"
          className="animate-float-slow animate-pulse-glow group relative h-52 w-80 sm:h-64 sm:w-[400px] cursor-pointer rounded-2xl border-2 border-amber-400/70 bg-gradient-to-br from-[#c81922] via-[#990e17] to-[#59050b] shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
        >
          {/* Golden-red inner light glow */}
          <div
            ref={lightRef}
            className="pointer-events-none absolute inset-x-4 top-2 h-32 rounded-full bg-gradient-to-t from-amber-400/90 via-red-500/70 to-transparent opacity-0 blur-xl"
          />

          {/* Sliding Invitation Card inside */}
          <div
            ref={cardRef}
            className="pointer-events-none absolute inset-x-4 top-3 z-[15] flex h-44 sm:h-52 flex-col items-center justify-center rounded-xl border-2 border-amber-300 bg-gradient-to-b from-[#1e0408] to-[#0a1a3d] p-4 text-center opacity-0 shadow-2xl"
          >
            <p className="font-comic text-sm tracking-widest text-amber-300">
              OUR LITTLE PRINCE
            </p>
            <p className="font-script gold-glow-text mt-1 text-2xl sm:text-3xl font-bold">
              Sanjeet Manish Kawale
            </p>
            <p className="font-comic mt-1 text-lg text-white">IS TURNING 5!</p>
          </div>

          {/* Envelope Front Pocket */}
          <div className="absolute inset-0 z-20 overflow-hidden rounded-2xl">
            <div
              className="absolute inset-0 bg-gradient-to-tr from-[#7a0912] via-[#b8141e] to-[#e62429]"
              style={{
                clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)",
              }}
            />
            {/* Gold trim lines */}
            <svg
              viewBox="0 0 400 260"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 260 L200 115 L400 260"
                stroke="rgba(255,215,0,0.45)"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Envelope Top Flap */}
          <div
            ref={flapRef}
            className="absolute inset-x-0 top-0 z-30 h-32 sm:h-40 origin-top rounded-t-2xl"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="h-full w-full rounded-t-2xl border-b-2 border-amber-400/60 bg-gradient-to-b from-[#e62429] to-[#a10d16] shadow-lg"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />
            {/* Spider Wax Seal */}
            <div
              ref={sealRef}
              className="absolute left-1/2 bottom-2 -translate-x-1/2 flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-300 bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-700 shadow-[0_4px_15px_rgba(0,0,0,0.6)]"
            >
              <span className="font-comic text-xl text-black">5</span>
            </div>
          </div>

          {/* Spider Web Wrapping Around Envelope */}
          <svg
            ref={webWrapRef}
            viewBox="0 0 400 260"
            fill="none"
            className="pointer-events-none absolute -inset-3 z-40 h-[calc(100%+24px)] w-[calc(100%+24px)]"
          >
            <g stroke="rgba(255,255,255,0.65)" strokeWidth="1.5">
              <line x1="0" y1="0" x2="115" y2="90" />
              <line x1="0" y1="45" x2="100" y2="110" />
              <line x1="400" y1="260" x2="285" y2="170" />
              <line x1="400" y1="215" x2="300" y2="150" />
              <path d="M 15 0 Q 25 35 0 65" />
              <path d="M 48 0 Q 60 60 0 110" />
              <path d="M 385 260 Q 375 225 400 195" />
              <path d="M 352 260 Q 340 200 400 150" />
            </g>
          </svg>
        </div>

        {/* CTA Button */}
        <button
          ref={buttonRef}
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          className="comic-shadow mt-10 inline-flex items-center gap-3 rounded-full border-3 border-black bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 px-8 py-4 font-comic text-xl sm:text-2xl tracking-wider text-black transition-all duration-200 hover:-translate-y-1 hover:brightness-110 active:translate-y-0.5 disabled:opacity-60 cursor-pointer"
        >
          <Sparkles className="h-6 w-6 text-red-700" />
          <span>{isOpening ? "OPENING..." : "OPEN YOUR INVITATION"}</span>
        </button>
      </div>
    </section>
  );
}
