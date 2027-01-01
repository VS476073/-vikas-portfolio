import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 512 is the exact width of the hero photo, so it is shown pixel for pixel.
    deviceSizes: [512, 640, 750, 828, 1080, 1200, 1920],
  },
};

export default nextConfig;
