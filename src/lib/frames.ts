export const TOTAL_FRAMES = 192;

export const FRAME_URLS: string[] = Array.from(
  { length: TOTAL_FRAMES },
  (_, index) => {
    const padded = String(index).padStart(3, "0");
    return `/sequence/frame_${padded}_delay-0.042s.webp`;
  }
);
