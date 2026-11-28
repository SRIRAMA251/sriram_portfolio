"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { FRAME_URLS, TOTAL_FRAMES } from "@/lib/frames";
import Overlay from "./Overlay";

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // High-stiffness spring for silky inertial scrubbing across 192 frames
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 340,
    damping: 38,
    mass: 0.25,
  });

  const drawFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Pick target frame if loaded, otherwise fall back to nearest loaded frame to eliminate flicker
    let img = imagesRef.current[targetIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = imagesRef.current[targetIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[targetIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetWidth = Math.max(1, Math.floor(rect.width * dpr));
    const targetHeight = Math.max(1, Math.floor(rect.height * dpr));

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    // Object-fit: cover math for mobile portrait through ultrawide desktop
    const canvasRatio = targetWidth / targetHeight;
    const imgRatio = img.naturalWidth / img.naturalHeight;

    let drawWidth: number;
    let drawHeight: number;
    let offsetX: number;
    let offsetY: number;

    if (canvasRatio > imgRatio) {
      drawWidth = targetWidth;
      drawHeight = targetWidth / imgRatio;
      offsetX = 0;
      // Keep the subject's head/eyes framed comfortably on ultrawide viewports
      offsetY = (targetHeight - drawHeight) * 0.35;
    } else {
      drawHeight = targetHeight;
      drawWidth = targetHeight * imgRatio;
      offsetX = (targetWidth - drawWidth) * 0.5;
      offsetY = 0;
    }

    ctx.fillStyle = "#0a0a0c";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Preload all 192 WebP frames in useEffect (frame 0 first for instant paint)
  useEffect(() => {
    let isCancelled = false;
    let count = 0;

    const handleLoadSuccess = (index: number, img: HTMLImageElement) => {
      if (isCancelled) return;
      imagesRef.current[index] = img;
      count += 1;
      setLoadedCount(count);

      if (index === 0) {
        setFirstFrameReady(true);
        drawFrame(0);
      } else if (index === currentFrameRef.current) {
        drawFrame(index);
      }
    };

    const loadSingleFrame = (index: number) => {
      const img = new Image();
      img.decoding = "async";
      img.src = FRAME_URLS[index];
      img.onload = () => handleLoadSuccess(index, img);
      img.onerror = () => {
        if (!isCancelled) {
          count += 1;
          setLoadedCount(count);
        }
      };
    };

    // Paint frame 0 immediately, then preload remaining frames cleanly
    loadSingleFrame(0);

    const remainingIndices = Array.from(
      { length: TOTAL_FRAMES - 1 },
      (_, i) => i + 1
    );

    // Prioritize even-numbered stride first so scrubbing feels complete almost instantly, then fill odd frames
    const orderedIndices = [
      ...remainingIndices.filter((i) => i % 2 === 0),
      ...remainingIndices.filter((i) => i % 2 !== 0),
    ];

    orderedIndices.forEach((index) => {
      loadSingleFrame(index);
    });

    return () => {
      isCancelled = true;
    };
  }, [drawFrame]);

  // Keep canvas crisp on viewport resize / orientation changes
  useEffect(() => {
    const handleResize = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        drawFrame(currentFrameRef.current);
      });
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrame]);

  // Scrub frame index as user scrolls through the 500vh container
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.round(clamped * (TOTAL_FRAMES - 1))
    );

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        drawFrame(frameIndex);
      });
    }
  });

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Interactive Portrait Sequence"
      className="relative h-[500vh] w-full bg-[#0a0a0c]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0a0a0c]">
        {/* Initial subtle fade-in once frame 0 is decoded */}
        <canvas
          ref={canvasRef}
          className={`h-full w-full block transition-opacity duration-700 ${
            firstFrameReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Mask bottom-right tiny studio corner & blend bottom edge seamlessly into #0a0a0c */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-20 w-36 bg-[radial-gradient(circle_at_bottom_right,#0a0a0c_45%,transparent_80%)]"
        />

        {/* Parallax Typography & Telemetry Overlay */}
        <Overlay scrollYProgress={smoothProgress} loadedCount={loadedCount} />
      </div>
    </section>
  );
}
