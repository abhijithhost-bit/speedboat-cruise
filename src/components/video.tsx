"use client";

import dynamic from "next/dynamic";
import { CSSProperties, useMemo } from "react";
import type { MuxPlayerCSSProperties } from "@mux/mux-player-react";

const MuxPlayer = dynamic(() => import("@mux/mux-player-react"), {
    ssr: false,
});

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

    return (
        <div style={containerStyle} className={className}>
            <MuxPlayer
                playbackId={playbackId}
                streamType="on-demand"
                metadata={metadata}
                title={metadata?.video_title}
                autoPlay={autoplay}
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
                onError={
                    onError
                        ? (evt) => {
                              const detail = evt.detail?.detail;
                              onError(new Error(detail?.message || "Video playback error"));
                          }
                        : undefined
                }
            />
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