import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Humanize AI",
    short_name: "Humanize AI",
    description:
      "Humanize AI text with #1 AI humanizer, for free. Easily convert AI-generated text into human-like content.",
    start_url: "/",
    display: "standalone",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
