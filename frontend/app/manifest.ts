import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PlainLens — Simple Document Explanations",
    short_name: "PlainLens",
    description:
      "Snap a photo of any confusing paper. Get a calm, simple answer in English, Hindi, or Hinglish.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f5",
    theme_color: "#1d6f5f",
  };
}
