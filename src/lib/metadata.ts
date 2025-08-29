import { Metadata } from "next";

export const metaTitle = "Humanize AI";
export const metaDescription =
  "Humanize AI text with #1 AI humanizer, for free. Easily convert AI-generated text into human-like content.";
export const canonicalUrl = "https://humanize.yaps.gg";

export const openGraph: Metadata["openGraph"] = {
  title: metaTitle,
  description: metaDescription,
  type: "website",
  siteName: "Humanize AI",
  locale: "en_US",
  images: [
    {
      url: "/opengraph-image.png",
      width: 1200,
      height: 630,
    },
  ],
};

export const twitter: Metadata["twitter"] = {
  title: metaTitle,
  description: metaDescription,
  card: "summary_large_image",
  images: [
    {
      url: "/twitter-image.png",
      width: 1200,
      height: 630,
    },
  ],
};
