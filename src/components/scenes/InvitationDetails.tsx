"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Share2,
  Check,
} from "lucide-react";
import { CornerSpiderWeb } from "@/components/svg/SpiderWebs";
import {
  ComicHalftoneOverlay,
  FloatingParticles,
} from "@/components/effects/ParticlesAndHalftone";
import {
  INVITATION_CONFIG,
  getGoogleMapsUrl,
  getWhatsAppRsvpUrl,
} from "@/config/invitation";

gsap.registerPlugin(ScrollTrigger);

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeCountdown(): CountdownState {
  const target = new Date(INVITATION_CONFIG.eventIsoDate).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

export function InvitationDetails() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [countdown, setCountdown] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => {
      setCountdown(computeCountdown());
    }, 0);
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 50, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: INVITATION_CONFIG.shareTitle,
          text: INVITATION_CONFIG.shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fallback to clipboard below
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(
          `${INVITATION_CONFIG.shareText}\n${shareUrl}`
        );
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
      } catch {
        // Ignore clipboard errors
      }
    }
  };

  return (
    <section
      id="scene-details"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-spidey-radial px-4 py-20"
    >
      <ComicHalftoneOverlay opacity={0.24} />
      <FloatingParticles />

      <div
        ref={cardRef}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border-4 border-amber-400/80 bg-gradient-to-b from-[#1e0409]/95 via-[#0b1b3f]/95 to-[#1b0308]/95 p-6 sm:p-10 text-center shadow-[0_0_70px_rgba(230,36,41,0.45)] backdrop-blur-md"
      >
        {/* Subtle Corner Spider Webs */}
        <CornerSpiderWeb
          position="top-left"
          className="absolute top-0 left-0 h-28 w-28 sm:h-36 sm:w-36"
          opacity={0.35}
        />
        <CornerSpiderWeb
          position="top-right"
          className="absolute top-0 right-0 h-28 w-28 sm:h-36 sm:w-36"
          opacity={0.35}
        />
        <CornerSpiderWeb
          position="bottom-left"
          className="absolute bottom-0 left-0 h-24 w-24 sm:h-32 sm:w-32"
          opacity={0.25}
        />
        <CornerSpiderWeb
          position="bottom-right"
          className="absolute bottom-0 right-0 h-24 w-24 sm:h-32 sm:w-32"
          opacity={0.25}
        />

        {/* Invitation Header */}
        <p className="font-comic text-xl sm:text-2xl tracking-[0.22em] text-amber-300">
          Join us for the celebration of his
        </p>

        <h2 className="font-script gold-glow-text mt-2 text-4xl sm:text-6xl font-bold leading-tight">
          5th Birthday
        </h2>

        {/* <p className="font-comic comic-text-shadow mt-2 text-3xl sm:text-4xl tracking-wider text-white">
          IS TURNING 5!
        </p> */}

        <div className="mx-auto my-6 h-0.5 w-48 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

        {/* Event Details Grid */}
        <div className="space-y-5 text-left sm:text-center">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-black/40 p-4">
              <div className="flex items-center justify-start sm:justify-center gap-2 text-amber-300">
                <Calendar className="h-5 w-5" />
                <span className="font-comic text-lg tracking-wider">
                  {INVITATION_CONFIG.dateLabel}
                </span>
              </div>
              <p className="mt-1.5 text-base sm:text-lg font-bold text-white">
                {INVITATION_CONFIG.dateValue}
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-black/40 p-4">
              <div className="flex items-center justify-start sm:justify-center gap-2 text-amber-300">
                <Clock className="h-5 w-5" />
                <span className="font-comic text-lg tracking-wider">
                  {INVITATION_CONFIG.timeLabel}
                </span>
              </div>
              <p className="mt-1.5 text-base sm:text-lg font-bold text-white">
                {INVITATION_CONFIG.timeValue}
              </p>
            </div>
          </div>

          {/* Venue Card */}
          <div className="rounded-2xl border border-white/15 bg-black/40 p-5">
            <div className="flex items-center justify-start sm:justify-center gap-2 text-amber-300">
              <MapPin className="h-5 w-5" />
              <span className="font-comic text-lg tracking-wider">
                {INVITATION_CONFIG.venueLabel}
              </span>
            </div>
            <p className="mt-2 text-lg sm:text-xl font-extrabold tracking-wide text-amber-200">
              {INVITATION_CONFIG.venueName}
            </p>
            <address className="mt-1 not-italic text-sm sm:text-base font-medium leading-relaxed text-white/90">
              {INVITATION_CONFIG.venueLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>

        {/* Live Countdown Timer */}
        <div className="mt-7">
          <p className="font-comic text-sm sm:text-base tracking-[0.2em] text-amber-300 uppercase">
            {countdown.isPast
              ? "IT'S PARTY TIME!"
              : "COUNTDOWN TO THE SUPERHERO PARTY"}
          </p>
          <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-4">
            {[
              { label: "DAYS", value: countdown.days },
              { label: "HOURS", value: countdown.hours },
              { label: "MINS", value: countdown.minutes },
              { label: "SECS", value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-amber-400/40 bg-gradient-to-b from-red-900/60 to-black/70 px-2 py-3 shadow-inner"
              >
                <div className="font-comic text-2xl sm:text-4xl text-amber-300">
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="text-[10px] sm:text-xs font-bold tracking-widest text-white/75">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons: WhatsApp RSVP, Google Maps, Share */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {/* <a
            href={getWhatsAppRsvpUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="comic-shadow inline-flex items-center justify-center gap-2 rounded-full border-2 border-black bg-gradient-to-r from-emerald-400 to-green-600 px-6 py-3.5 font-bold text-black transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageCircle className="h-5 w-5" />
            <span>RSVP on WhatsApp</span>
          </a> */}

          <a
            href={getGoogleMapsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="comic-shadow inline-flex items-center justify-center gap-2 rounded-full border-2 border-black bg-gradient-to-r from-blue-400 to-blue-600 px-6 py-3.5 font-bold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Navigation className="h-5 w-5" />
            <span>Open in Maps</span>
          </a>

          {/* <button
            type="button"
            onClick={handleShare}
            className="comic-shadow inline-flex items-center justify-center gap-2 rounded-full border-2 border-black bg-gradient-to-r from-amber-300 to-amber-500 px-6 py-3.5 font-bold text-black transition-transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-5 w-5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="h-5 w-5" />
                <span>Share</span>
              </>
            )}
          </button> */}
        </div>

        <p className="mt-4 text-xs text-white/65">
          RSVP Contact: {INVITATION_CONFIG.whatsappDisplay}
        </p>
      </div>
    </section>
  );
}
