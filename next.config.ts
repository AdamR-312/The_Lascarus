import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client"],
  images: {
    remotePatterns: [
      { hostname: "avatars.steamstatic.com" },
      { hostname: "media.steampowered.com" },
      { hostname: "cdn.cloudflare.steamstatic.com" },
      { hostname: "openweathermap.org" },
      { hostname: "i.ytimg.com" },
      { hostname: "b.thumbs.redditmedia.com" },
      { hostname: "lh3.googleusercontent.com" },
    ],
  },
};

export default nextConfig;
