"use client";

import React, { useState } from "react";
import { Volume2, VolumeX, RotateCcw } from "lucide-react";
import { EnvelopeOpening } from "@/components/scenes/EnvelopeOpening";
import { SpiderManEntrance } from "@/components/scenes/SpiderManEntrance";
import { BirthdayBoyIntro } from "@/components/scenes/BirthdayBoyIntro";
import { BigAnnouncement } from "@/components/scenes/BigAnnouncement";
import { PhotoShowcase } from "@/components/scenes/PhotoShowcase";
import { InvitationDetails } from "@/components/scenes/InvitationDetails";
import { FinalCelebration } from "@/components/scenes/FinalCelebration";
import { soundEngine } from "@/lib/soundEngine";

const SCENE_LINKS = [
  { id: "scene-entrance", label: "Hero" },
  { id: "scene-birthday-boy", label: "Prince" },
  { id: "scene-turning-five", label: "Turning 5" },
  { id: "scene-hero-photo", label: "Photo" },
  { id: "scene-details", label: "Details" },
  { id: "scene-celebration", label: "Party" },
];

export function InvitationExperience() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const handleOpenComplete = () => {
    setIsOpened(true);
    setIsMusicOn(soundEngine.getMusicPlaying());
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleToggleMusic = () => {
    const active = soundEngine.toggleMusic();
    setIsMusicOn(active);
  };

  const handleReplay = () => {
    soundEngine.playEnvelopeOpen();
    window.scrollTo({ top: 0, behavior: "instant" });
    setIsOpened(false);
    setReplayKey((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#1b0205]">
      {/* Persistent Top-Right Music ON/OFF Control */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        {/* {isOpened && (
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay invitation animation"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-black/75 px-3.5 py-2 text-xs font-bold tracking-wider text-amber-300 backdrop-blur-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">REPLAY</span>
          </button>
        )} */}

        {/* <button
          type="button"
          onClick={handleToggleMusic}
          aria-label={isMusicOn ? "Mute background music" : "Play background music"}
          className="comic-shadow inline-flex items-center gap-2 rounded-full border-2 border-black bg-gradient-to-r from-amber-300 to-amber-500 px-4 py-2 text-xs sm:text-sm font-extrabold tracking-wider text-black transition-transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isMusicOn ? (
            <>
              <Volume2 className="h-4 w-4 text-red-700" />
              <span>MUSIC: ON</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-zinc-800" />
              <span>MUSIC: OFF</span>
            </>
          )}
        </button> */}
      </div>

      {/* Scene 1: Opening Envelope (Never auto-skipped) */}
      {!isOpened && (
        <EnvelopeOpening
          key={`envelope-${replayKey}`}
          onOpenComplete={handleOpenComplete}
        />
      )}

      {/* Main Superhero Birthday Experience (Scenes 2 - 6) */}
      {isOpened && (
        <main key={`story-${replayKey}`} className="relative">
          {/* Quick Scene Navigation Dots (Desktop/Tablet) */}
          <nav
            aria-label="Invitation scenes"
            className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex"
          >
            {SCENE_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                title={item.label}
                className="group flex items-center justify-end gap-2"
              >
                <span className="rounded bg-black/80 px-2 py-0.5 text-[11px] font-bold tracking-wider text-amber-300 opacity-0 transition-opacity group-hover:opacity-100">
                  {item.label}
                </span>
                <span className="h-3 w-3 rounded-full border border-amber-300 bg-red-600/80 transition-transform group-hover:scale-125 group-hover:bg-amber-400" />
              </a>
            ))}
          </nav>

          <SpiderManEntrance />
          <BirthdayBoyIntro />
          <BigAnnouncement />
          <PhotoShowcase />
          <InvitationDetails />
          <FinalCelebration onReplay={handleReplay} />
        </main>
      )}
    </div>
  );
}
