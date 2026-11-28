import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Turbopack's on-disk dev cache (on by default since 16.1) went stale on this machine
    // after files were moved and branches switched, serving an old globals.css.
    // Disabled so `next dev` always compiles from source; costs a slightly slower startup.
    turbopackFileSystemCacheForDev: false,
    // Site-wide 404 (src/app/global-not-found.tsx): the root layout lives under the dynamic
    // [lang] segment, so a regular not-found.tsx can't be composed with it.
    globalNotFound: true,
  },
};

export default nextConfig;
