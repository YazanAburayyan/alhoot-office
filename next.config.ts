import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Next 16 only allows quality 75 by default; other values are silently coerced to the nearest allowed one.
    // 90 is used for the homepage photos (ImageSlot). 3840 is already in the default deviceSizes.
    qualities: [75, 90],
  },
};

export default nextConfig;
