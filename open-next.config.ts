import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Cloudflare runs `npm run build`. That script is the OpenNext build, so the
// Next.js compile has to be a separate script or this loops.
export default {
  ...defineCloudflareConfig(),
  buildCommand: "npm run build:next",
};
