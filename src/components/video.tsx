"use client";

import { CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type MuxPlayerDefault from "@mux/mux-player-react";
import type { MuxPlayerCSSProperties, MuxPlayerRefAttributes } from "@mux/mux-player-react";

type MuxPlayerComponent = typeof MuxPlayerDefault;

/** Detects iOS/iPadOS devices (Safari, Chrome, Firefox, Edge, and in-app WebViews all use WebKit). */
function isIOSDevice(): boolean {
    if (typeof navigator === "undefined") return false;
    return (
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    );
}

/** Safely finds the underlying native <video> element inside MuxPlayer's shadow DOM. */
function getInnerVideoElement(el: MuxPlayerRefAttributes | null): HTMLVideoElement | null {
    if (!el) return null;
    const muxVideo = el.shadowRoot?.querySelector("mux-video") as (HTMLElement & { shadowRoot?: ShadowRoot | null }) | null;
    const nativeVideo =
        (muxVideo?.shadowRoot?.querySelector("video") as HTMLVideoElement | null) ??
        (el.shadowRoot?.querySelector("video") as HTMLVideoElement | null);
    return nativeVideo ?? null;
}

/** Ensures muted/playsinline/loop attributes are set directly on a native <video> element. */
function syncNativeVideoAttributes(
    video: HTMLVideoElement,
    {
        muted,
        autoplay,
        loop,
        disableExtraUI,
    }: {
        muted: boolean;
        autoplay: boolean;
        loop: boolean;
        disableExtraUI: boolean;
    }
) {
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("x-webkit-airplay", "deny");

    if (disableExtraUI) {
        video.setAttribute("disableremoteplayback", "");
        video.disablePictureInPicture = true;
    }

    if (loop) {
        video.loop = true;
        video.setAttribute("loop", "");
    } else {
        video.loop = false;
        video.removeAttribute("loop");
    }

    if (autoplay) {
        video.autoplay = true;
        video.setAttribute("autoplay", "");
    } else {
        video.autoplay = false;
        video.removeAttribute("autoplay");
    }

    if (muted) {
        video.setAttribute("muted", "");
    } else {
        video.removeAttribute("muted");
    }

    video.defaultMuted = muted;
    video.muted = muted;
    if (!muted) {
        video.volume = 1;
    }
}

/** Ensures muted/playsinline/loop attributes are set directly on the DOM (fixes React 19 custom element property mismatch). */
function syncMediaAttributes(
    el: MuxPlayerRefAttributes,
    {
        muted,
        autoplay,
        loop,
    }: {
        muted: boolean;
        autoplay: boolean;
        loop: boolean;
    }
) {
    // Plays inline across iOS Safari and older in-app WebViews (WhatsApp/Instagram/Facebook)
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");

    if (loop) {
        el.setAttribute("loop", "");
    } else {
        el.removeAttribute("loop");
    }

    if (autoplay) {
        el.setAttribute("autoplay", muted ? "muted" : "");
    } else {
        el.removeAttribute("autoplay");
    }

    if (muted) {
        el.setAttribute("muted", "");
    } else {
        el.removeAttribute("muted");
    }

    el.muted = muted;
    el.defaultMuted = muted;

    const innerVideo = getInnerVideoElement(el);
    if (innerVideo) {
        syncNativeVideoAttributes(innerVideo, { muted, autoplay, loop, disableExtraUI: true });
    }
}

export interface VideoItem {
    playbackId: string;
    device?: "desktop" | "mobile" | "all";
    metadata?: {
        video_id?: string;
        video_title?: string;
        viewer_user_id?: string;
    };
}

export const videoData: VideoItem[] = [
    {
        playbackId: "4giJ02E4Ze22aIczHj00BQ01mb63RyXMtB4ywfYFuV7MmA",
        device: "desktop",
        metadata: {
            video_id: "alleppey-desktop-v2",
            video_title: "Alleppey Speed Boat Cruise - Desktop",
        },
    },
    {
        playbackId: "999s4dGVxsA3200iYmMCG400LmruqRzrXru00bOzxgOaeA",
        device: "mobile",
        metadata: {
            video_id: "alleppey-mobile-v2",
            video_title: "Alleppey Speed Boat Cruise - Mobile",
        },
    },
];

export interface VideoProps {
    playbackId: string;
    metadata?: {
        video_id?: string;
        video_title?: string;
        viewer_user_id?: string;
    };
    // Orientation and layout
    orientation?: "landscape" | "portrait" | "auto";
    aspectRatio?: string; // e.g., "16/9", "9/16", "4/3"

    // Autoplay settings
    autoplay?: boolean;
    muted?: boolean; // Required for autoplay in most browsers
    loop?: boolean;

    // Playback controls
    controls?: boolean;
    showLoadingSpinner?: boolean;

    // Styling
    className?: string;
    style?: CSSProperties;
    rounded?: boolean;

    // Advanced features
    preload?: "auto" | "metadata" | "none";
    poster?: string; // Thumbnail image URL
    startTime?: number; // Start playback at specific time (seconds)

    // Callbacks
    onPlay?: () => void;
    onPlaying?: () => void;
    onTimeUpdate?: (currentTime: number) => void;
    onPause?: () => void;
    onEnded?: () => void;
    onError?: (error: Error) => void;
}

export default function Video({
    playbackId,
    metadata,
    orientation = "landscape",
    aspectRatio,
    autoplay = false,
    muted = true, // Default to muted for autoplay compatibility
    loop = true,
    controls = true,
    showLoadingSpinner = true,
    className = "",
    style,
    rounded = false,
    preload = "metadata",
    poster,
    startTime,
    onPlay,
    onPlaying,
    onTimeUpdate,
    onPause,
    onEnded,
    onError,
}: VideoProps) {
    const [useNativeIOS, setUseNativeIOS] = useState<boolean | null>(null);
    const [MuxPlayerComp, setMuxPlayerComp] = useState<MuxPlayerComponent | null>(null);
    const [playerEl, setPlayerEl] = useState<MuxPlayerRefAttributes | null>(null);
    const [nativeVideoEl, setNativeVideoEl] = useState<HTMLVideoElement | null>(null);
    const retriedErrorRef = useRef(false);
    const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // On iOS/iPadOS (including Chrome on iOS, which uses WKWebView), use native <video> HLS directly
    // to avoid Shadow DOM / ManagedMediaSource autoplay bugs. Non-iOS uses lazy-loaded MuxPlayer.
    useEffect(() => {
        const useNative = !controls && isIOSDevice();
        setUseNativeIOS(useNative);
        if (useNative) return;

        let active = true;
        import("@mux/mux-player-react")
            .then((mod) => {
                if (active) setMuxPlayerComp(() => mod.default);
            })
            .catch(() => {
                // Keep poster visible if chunk fails to load on unstable networks
            });
        return () => {
            active = false;
        };
    }, [controls]);

    // Reset retry flag whenever playbackId changes
    useEffect(() => {
        retriedErrorRef.current = false;
    }, [playbackId]);

    const tryPlayNative = useCallback(
        (video: HTMLVideoElement | null) => {
            if (!video) return;
            syncNativeVideoAttributes(video, {
                muted,
                autoplay,
                loop,
                disableExtraUI: !controls,
            });
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch(() => {
                    // Autoplay can be rejected (e.g. iOS Low Power Mode); gesture listener will retry
                });
            }
        },
        [muted, autoplay, loop, controls]
    );

    const tryPlay = useCallback(
        (el: MuxPlayerRefAttributes | null, forceMuted?: boolean) => {
            if (!el) return;
            syncMediaAttributes(el, {
                muted: forceMuted ?? muted,
                autoplay,
                loop,
            });
            const playPromise = el.play();
            if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch(() => {
                    // Autoplay can be rejected (e.g. iOS Low Power Mode); gesture listener will retry
                });
            }
        },
        [muted, autoplay, loop]
    );

    // Native iOS <video> attribute sync + autoplay retry on ready, tab resume, and valid user gestures
    useEffect(() => {
        if (!nativeVideoEl) return;
        syncNativeVideoAttributes(nativeVideoEl, {
            muted,
            autoplay,
            loop,
            disableExtraUI: !controls,
        });

        if (!autoplay) return;

        const attemptAutoplay = () => {
            if (nativeVideoEl.paused) {
                tryPlayNative(nativeVideoEl);
            }
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                attemptAutoplay();
            }
        };

        // touchend and click are recognized as valid user-activation gestures on iOS WKWebView
        const gestureEvents: (keyof WindowEventMap)[] = ["touchend", "pointerup", "click", "touchstart"];
        const cleanupGestureListeners = () => {
            gestureEvents.forEach((evtName) => {
                window.removeEventListener(evtName, attemptAutoplay);
            });
        };

        const handlePlaying = () => {
            cleanupGestureListeners();
        };

        gestureEvents.forEach((evtName) => {
            window.addEventListener(evtName, attemptAutoplay, { passive: true });
        });

        nativeVideoEl.addEventListener("loadedmetadata", attemptAutoplay);
        nativeVideoEl.addEventListener("canplay", attemptAutoplay);
        nativeVideoEl.addEventListener("playing", handlePlaying);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        const rafId = requestAnimationFrame(attemptAutoplay);

        return () => {
            cancelAnimationFrame(rafId);
            cleanupGestureListeners();
            nativeVideoEl.removeEventListener("loadedmetadata", attemptAutoplay);
            nativeVideoEl.removeEventListener("canplay", attemptAutoplay);
            nativeVideoEl.removeEventListener("playing", handlePlaying);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            if (retryTimerRef.current) {
                clearTimeout(retryTimerRef.current);
                retryTimerRef.current = null;
            }
        };
    }, [nativeVideoEl, muted, autoplay, loop, controls, playbackId, tryPlayNative]);

    // Sync HTML attributes & inner <video> properties whenever MuxPlayer element or props change
    useEffect(() => {
        if (!playerEl) return;
        syncMediaAttributes(playerEl, { muted, autoplay, loop });

        // Ensure shadow DOM <video> also receives muted/playsinline even if attached slightly later
        const rafId = requestAnimationFrame(() => {
            syncMediaAttributes(playerEl, { muted, autoplay, loop });
            if (autoplay && playerEl.paused) {
                tryPlay(playerEl);
            }
        });

        return () => cancelAnimationFrame(rafId);
    }, [playerEl, muted, autoplay, loop, playbackId, tryPlay]);

    // MuxPlayer autoplay retry on ready events, tab resume, and first user gesture
    useEffect(() => {
        if (!playerEl || !autoplay) return;

        const attemptAutoplay = () => {
            if (playerEl.paused) {
                tryPlay(playerEl);
            }
        };

        const handlePlaying = () => {
            cleanupGestureListeners();
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                attemptAutoplay();
            }
        };

        const gestureEvents: (keyof WindowEventMap)[] = ["touchend", "pointerup", "click", "touchstart"];
        const cleanupGestureListeners = () => {
            gestureEvents.forEach((evtName) => {
                window.removeEventListener(evtName, attemptAutoplay);
            });
        };

        gestureEvents.forEach((evtName) => {
            window.addEventListener(evtName, attemptAutoplay, { passive: true });
        });

        playerEl.addEventListener("loadedmetadata", attemptAutoplay);
        playerEl.addEventListener("canplay", attemptAutoplay);
        playerEl.addEventListener("playing", handlePlaying);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            cleanupGestureListeners();
            playerEl.removeEventListener("loadedmetadata", attemptAutoplay);
            playerEl.removeEventListener("canplay", attemptAutoplay);
            playerEl.removeEventListener("playing", handlePlaying);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            if (retryTimerRef.current) {
                clearTimeout(retryTimerRef.current);
                retryTimerRef.current = null;
            }
        };
    }, [playerEl, autoplay, tryPlay]);

    // Determine aspect ratio based on orientation
    const getAspectRatio = () => {
        if (aspectRatio) return aspectRatio;

        switch (orientation) {
            case "portrait":
                return "9/16"; // Mobile portrait
            case "landscape":
                return "16/9"; // Standard landscape
            case "auto":
                return "auto";
            default:
                return "16/9";
        }
    };

    // Container styles for responsive video
    const containerStyle: CSSProperties = {
        position: "relative",
        width: "100%",
        aspectRatio: getAspectRatio(),
        overflow: "hidden",
        borderRadius: rounded ? "1rem" : "0",
        ...style,
    };

    const playerStyle: MuxPlayerCSSProperties = useMemo(
        () => ({
            width: "100%",
            height: "100%",
            display: "block",
            "--media-object-fit": "cover",
            "--media-object-position": "center",
            ...(!controls && {
                "--controls": "none",
                "--controls-backdrop-color": "transparent",
                "--dialog": "none",
                pointerEvents: "none",
            }),
            ...(!showLoadingSpinner && {
                "--loading-indicator": "none",
            }),
        }),
        [controls, showLoadingSpinner]
    );

    const hlsSrc = `https://stream.mux.com/${playbackId}.m3u8`;

    return (
        <div style={containerStyle} className={className}>
            {useNativeIOS === true && (
                <video
                    ref={setNativeVideoEl}
                    src={hlsSrc}
                    autoPlay={autoplay}
                    muted={muted}
                    loop={loop}
                    playsInline
                    preload={preload}
                    controls={controls}
                    poster={poster || undefined}
                    title={metadata?.video_title}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                        display: "block",
                        pointerEvents: controls ? "auto" : "none",
                    }}
                    onPlay={onPlay ? () => onPlay() : undefined}
                    onPlaying={onPlaying ? () => onPlaying() : undefined}
                    onTimeUpdate={
                        onTimeUpdate
                            ? (evt) => {
                                  onTimeUpdate(evt.currentTarget.currentTime ?? 0);
                              }
                            : undefined
                    }
                    onPause={onPause ? () => onPause() : undefined}
                    onEnded={onEnded ? () => onEnded() : undefined}
                    onError={() => {
                        if (autoplay && !retriedErrorRef.current && nativeVideoEl) {
                            retriedErrorRef.current = true;
                            retryTimerRef.current = setTimeout(() => {
                                nativeVideoEl.load();
                                tryPlayNative(nativeVideoEl);
                            }, 1500);
                        }
                        if (onError) {
                            onError(new Error("Video playback error"));
                        }
                    }}
                />
            )}
            {useNativeIOS === false && MuxPlayerComp && (
                <MuxPlayerComp
                    ref={setPlayerEl}
                    playbackId={playbackId}
                    streamType="on-demand"
                    metadata={metadata}
                    title={metadata?.video_title}
                    autoPlay={autoplay ? (controls ? autoplay : "muted") : false}
                    muted={muted}
                    loop={loop}
                    playsInline
                    preload={preload}
                    poster={poster ?? (controls ? undefined : "")}
                    startTime={startTime}
                    nohotkeys={!controls}
                    noVolumePref={!controls}
                    noMutedPref={!controls}
                    disablePictureInPicture={!controls}
                    style={playerStyle}
                    onPlay={onPlay ? () => onPlay() : undefined}
                    onPlaying={onPlaying ? () => onPlaying() : undefined}
                    onTimeUpdate={
                        onTimeUpdate
                            ? (evt) => {
                                  const target = evt.currentTarget as { currentTime?: number } | null;
                                  onTimeUpdate(target?.currentTime ?? 0);
                              }
                            : undefined
                    }
                    onPause={onPause ? () => onPause() : undefined}
                    onEnded={onEnded ? () => onEnded() : undefined}
                    onError={(evt) => {
                        if (autoplay && !retriedErrorRef.current && playerEl) {
                            retriedErrorRef.current = true;
                            retryTimerRef.current = setTimeout(() => {
                                playerEl.load();
                                tryPlay(playerEl);
                            }, 1500);
                        }
                        if (onError) {
                            const detail = evt.detail?.detail;
                            onError(new Error(detail?.message || "Video playback error"));
                        }
                    }}
                />
            )}
        </div>
    );
}

// Preset components for common use cases

export function LandingPageHero({
    playbackId,
    metadata,
    className = "",
}: {
    playbackId: string;
    metadata?: VideoProps["metadata"];
    className?: string;
}) {
    return (
        <Video
            playbackId={playbackId}
            metadata={metadata}
            orientation="landscape"
            autoplay={true}
            muted={true}
            loop={true}
            controls={false}
            showLoadingSpinner={false}
            rounded={false}
            preload="auto"
            className={className}
            style={{
                maxHeight: "100vh",
            }}
        />
    );
}

export function PortraitVideo({
    playbackId,
    metadata,
    className = "",
}: {
    playbackId: string;
    metadata?: VideoProps["metadata"];
    className?: string;
}) {
    return (
        <Video
            playbackId={playbackId}
            metadata={metadata}
            orientation="portrait"
            autoplay={true}
            muted={false}
            loop={true}
            controls={true}
            rounded={true}
            className={className}
            style={{
                maxWidth: "600px",
                margin: "0 auto",
            }}
        />
    );
}

export function BackgroundVideo({
    playbackId,
    metadata,
    overlay = true,
    overlayOpacity = 0.3,
}: {
    playbackId: string;
    metadata?: VideoProps["metadata"];
    overlay?: boolean;
    overlayOpacity?: number;
}) {
    return (
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <Video
                playbackId={playbackId}
                metadata={metadata}
                orientation="landscape"
                autoplay={true}
                muted={true}
                loop={true}
                controls={false}
                showLoadingSpinner={false}
                preload="auto"
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    aspectRatio: "unset",
                    zIndex: 0,
                }}
            />
            {overlay && (
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})`,
                        zIndex: 1,
                        pointerEvents: "none",
                    }}
                />
            )}
        </div>
    );
}