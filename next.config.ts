import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev server trusts localhost. Previews open on 127.0.0.1, which is a
  // different host, and without this the browser is served a page whose
  // client JavaScript never starts.
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
