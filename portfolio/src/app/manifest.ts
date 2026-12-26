import type { MetadataRoute } from "next";
import { profile } from "@/content/story";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.name,
    short_name: "Adithya",
    description: profile.description,
    start_url: "/",
    display: "browser",
    background_color: "#f6faf9",
    theme_color: "#d7ebf4",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
