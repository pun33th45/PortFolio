import type { MetadataRoute } from "next";
import { profile } from "@/data/site";
import { theme } from "@/data/themes";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name}, ${profile.role}`,
    short_name: profile.name,
    start_url: "/",
    display: "browser",
    background_color: theme.paper,
    theme_color: theme.paper,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
