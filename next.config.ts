import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/legacy-redirects";

const wordpressHostname = process.env.WORDPRESS_HOSTNAME;
const wordpressUrl = process.env.WORDPRESS_URL;
const parsedWordpressHostname = wordpressUrl ? new URL(wordpressUrl).hostname : undefined;
const imageHostnames = Array.from(
  new Set(
    [wordpressHostname, parsedWordpressHostname]
      .filter((hostname): hostname is string => Boolean(hostname))
      .reduce<string[]>((hostnames, hostname) => {
        const normalizedHostname = hostname.replace(/^https?:\/\//, "");
        if (normalizedHostname.startsWith("www.")) {
          hostnames.push(normalizedHostname, normalizedHostname.replace(/^www\./, ""));
        } else {
          hostnames.push(normalizedHostname, `www.${normalizedHostname}`);
        }
        return hostnames;
      }, [])
  )
);

const nextConfig: NextConfig = {
  distDir: process.env.KC_BUILD_DIR || ".next-local",
  output: "standalone",
  async headers() {
    return [
      {
        // Only ordinary, anonymous homepage documents are candidates for the
        // short Cloudflare edge-cache experiment. RSC and cookie-bearing
        // responses must keep their normal Next.js cache behavior.
        source: "/",
        missing: [
          { type: "header", key: "rsc" },
          { type: "header", key: "cookie" },
        ],
        headers: [
          { key: "Cloudflare-CDN-Cache-Control", value: "public, max-age=120" },
        ],
      },
    ];
  },
  images: {
    remotePatterns: imageHostnames.map((hostname) => ({
      protocol: "https",
      hostname,
      port: "",
      pathname: "/**",
    })),
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "kc-induction.com" }],
        destination: "https://www.kc-induction.com/:path*",
        statusCode: 301,
      },
      ...legacyRedirects,
      { source: "/equipment/sr-s10", destination: "/equipment/sr-s604", permanent: true },
      { source: "/equipment/sr-051", destination: "/equipment/sr-6151", permanent: true },
      { source: "/equipment/sr-151", destination: "/equipment/sr-6152", permanent: true },
      { source: "/equipment/sr-391", destination: "/equipment/sr-630", permanent: true },
      { source: "/equipment/sp-50h", destination: "/equipment/sp-617h", permanent: true },
      { source: "/equipment/sh-1000", destination: "/equipment/sh-6120", permanent: true },
      { source: "/equipment/sh-1001", destination: "/equipment/sh-660", permanent: true },
      { source: "/equipment/sh-101j", destination: "/equipment/sh-680j", permanent: true },
      { source: "/equipment/sh-300j", destination: "/equipment/sh-6150j", permanent: true },
      { source: "/products/sf6-leak-detector", destination: "/products", permanent: true },
      { source: "/products/sf6-room-monitor", destination: "/products", permanent: true },
      { source: "/products/sf6-gas-analyzer", destination: "/products", permanent: true },
      { source: "/products/sf6-gas-filling-cart", destination: "/products", permanent: true },
      { source: "/products/sf6-gas-filling-kit", destination: "/products", permanent: true },
      { source: "/products/sf6-gas-fittings", destination: "/products", permanent: true },
      { source: "/products/sf6-service-carts", destination: "/products", permanent: true },
      { source: "/products/sf6-regeneration-system", destination: "/products", permanent: true },
      { source: "/products/mobile-sf6-vacuum-pump-unit", destination: "/products", permanent: true },
      { source: "/sf6-calculator", destination: "/products", permanent: true },
      { source: "/projects", destination: "/solutions", permanent: true },
      { source: "/projects/sf6-gas-handling-and-regeneration-base", destination: "/solutions", permanent: true },
      { source: "/projects/sf6-gas-handling-for-underground-substation", destination: "/solutions", permanent: true },
      { source: "/projects/sf6-use-for-gas-insulated-switchgear-manufacturers", destination: "/solutions", permanent: true },
      { source: "/projects/ultra-high-voltage-sf6-handling-equipment", destination: "/solutions", permanent: true },
    ];
  },
};

export default nextConfig;
