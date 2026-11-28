import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // The dev server trusts localhost. Previews open on 127.0.0.1, which is a
  // different host, and without this the browser is served a page whose
  // client JavaScript never starts.
  allowedDevOrigins: ["127.0.0.1"],
  // Cache Components hang inside workerd and Cloudflare answers with error 1101.
  // OpenNext does not support them yet. The pages are static, so they do not need it.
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

initOpenNextCloudflareForDev();
