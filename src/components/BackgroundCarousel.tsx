"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import Video, { VideoItem } from "./video";

type BackgroundCarouselProps = {
  images?: string[];
  videos?: VideoItem[];
  intervalMs?: number;
  overlay?: boolean;
  overlayOpacity?: number;
  /** LCP poster image shown instantly before video loads — critical for Core Web Vitals */
  posterSrc?: string;
};

export default function BackgroundCarousel({
  images,
  videos,
  intervalMs = 10000,
  overlay = true,
  overlayOpacity = 0.3,
  posterSrc,
}: BackgroundCarouselProps) {
  const [index, setIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [loadVideos, setLoadVideos] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  // Detect screen size on client so only the matching video (desktop vs mobile) is loaded
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = (e: MediaQueryList | MediaQueryListEvent) => {
      setIsMobile(e.matches);
      setIndex(0);
      setVideoReady(false);
    };
    update(mq);
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  // Filter videos to match the current device
  const activeVideos = useMemo(() => {
    if (!videos || videos.length === 0 || isMobile === null) return [];
    const targetDevice = isMobile ? "mobile" : "desktop";
    const matched = videos.filter((v) => !v.device || v.device === "all" || v.device === targetDevice);
    return matched.length > 0 ? matched : videos;
  }, [videos, isMobile]);

  // Determine which mode we are in
  const mode = videos && videos.length > 0 ? "video" : images && images.length > 0 ? "image" : "none";
  const itemsLength = mode === "video" ? activeVideos.length : mode === "image" ? images!.length : 0;

  useEffect(() => {
    if (itemsLength <= 1) return;

    const id = setInterval(() => {
      setIndex((i) => (i + 1) % itemsLength);
    }, intervalMs);
    return () => clearInterval(id);
  }, [itemsLength, intervalMs]);

  // Delay video mount so the LCP poster and hydration finish first (shorter on desktop, longer on mobile)
  useEffect(() => {
    if (mode === "video" && isMobile !== null) {
      const delayMs = isMobile ? 1500 : 800;
      const t = setTimeout(() => setLoadVideos(true), delayMs);
      return () => clearTimeout(t);
    }
  }, [mode, isMobile]);

  if (mode === "none") return null;

  return (
    <div className="absolute inset-0 bg-black">

      {/* LCP Poster Image — stays ON TOP of video until actively playing */}
      {posterSrc && mode === "video" && (
        <div
          className={`absolute inset-0 z-[2] transition-opacity duration-700 ${videoReady ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          <Image
            src={posterSrc}
            alt="Speed boat in Alleppey backwaters — Kerala private cruise"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        </div>
      )}

      {/* Video Mode */}
      {mode === "video" && loadVideos && activeVideos.length > 0 && (
        <div id="hero-video-layer" className="contents">
          {activeVideos.map((video, i) => (
            <div
              key={video.playbackId + i}
              className={`absolute inset-0 pointer-events-none ${itemsLength > 1 ? "transition-opacity duration-700" : ""} ${i === index ? "opacity-100 z-[1]" : "opacity-0 z-0"}`}
            >
              <Video
                playbackId={video.playbackId}
                metadata={video.metadata}
                orientation={isMobile ? "portrait" : "landscape"}
                autoplay={i === index}
                muted={isMuted}
                loop={true}
                controls={false}
                showLoadingSpinner={false}
                poster=""
                preload={i === index || i === (index + 1) % itemsLength ? "auto" : "metadata"}
                onTimeUpdate={(currentTime) => {
                  if (i === index && currentTime > 0.05) {
                    setVideoReady(true);
                  }
                }}
                style={{
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                  inset: 0,
                  aspectRatio: "unset"
                }}
              />
            </div>
          ))}

          {/* Mute Toggle Button — clear of hero CTAs & Navbar, z-30 above z-10 hero text */}
          <div className="absolute top-20 right-4 sm:top-24 sm:right-6 md:top-auto md:bottom-28 md:right-8 z-30 animate-fade-in pointer-events-auto">
            <button
              type="button"
              onClick={() => {
                const nextMuted = !isMuted;
                setIsMuted(nextMuted);
                // Toggle muted synchronously inside the user-gesture handler for iOS Safari/WKWebView
                const layer = document.getElementById("hero-video-layer");
                if (layer) {
                  layer.querySelectorAll("video").forEach((vid) => {
                    vid.muted = nextMuted;
                    vid.defaultMuted = nextMuted;
                    if (nextMuted) vid.setAttribute("muted", "");
                    else {
                      vid.removeAttribute("muted");
                      vid.volume = 1;
                    }
                    if (!nextMuted && vid.paused) vid.play().catch(() => {});
                  });
                  layer.querySelectorAll("mux-player").forEach((mp) => {
                    const el = mp as HTMLMediaElement & { shadowRoot?: ShadowRoot | null };
                    el.muted = nextMuted;
                    if (nextMuted) el.setAttribute("muted", "");
                    else el.removeAttribute("muted");
                    const inner =
                      (el.shadowRoot?.querySelector("mux-video")?.shadowRoot?.querySelector("video") as HTMLVideoElement | null) ??
                      (el.shadowRoot?.querySelector("video") as HTMLVideoElement | null);
                    if (inner) {
                      inner.muted = nextMuted;
                      inner.defaultMuted = nextMuted;
                      if (!nextMuted) {
                        inner.removeAttribute("muted");
                        inner.volume = 1;
                        if (inner.paused) inner.play().catch(() => {});
                      }
                    }
                  });
                }
              }}
              className="p-3 rounded-full bg-black/55 hover:bg-black/75 active:scale-95 text-white backdrop-blur-md border border-white/25 shadow-lg transition-all hover:scale-105 hover:border-emerald-400/60 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              aria-pressed={!isMuted}
            >
              {isMuted ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Image Mode */}
      {mode === "image" && images && (
        <>
          {images.map((src, i) => (
            <div
              key={src + i}
              className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
            >
              <Image
                src={src}
                alt={`Hero background ${i + 1}`}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
        </>
      )}

      {/* Overlay */}
      {overlay && (
        <div
          className="absolute inset-0 z-[5] pointer-events-none"
          style={{
            backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})`,
          }}
        />
      )}
    </div>
  );
}
