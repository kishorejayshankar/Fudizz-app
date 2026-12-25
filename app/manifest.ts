import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const base = process.env.BASE_PATH || "";
  return {
    name: "Fudizz — Where Food Lovers Connect",
    short_name: "Fudizz",
    description: "Discover dishes through people who genuinely love food.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8F0",
    theme_color: "#C2410C",
    icons: [
      {
        src: `${base}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
