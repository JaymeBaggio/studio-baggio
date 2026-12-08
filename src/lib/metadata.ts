import type { Metadata } from "next";
import { siteUrl } from "@/lib/utils";

const shareImageAlt =
  "Studio Baggio. Your AI strategy and implementation partner. AI to win more business. And deliver more value.";

// The share card, and the same card centred on a taller canvas for the 4:3 and 1:1 shapes Google
// asks for.
export const defaultOpenGraphImage = {
  url: "/assets/og/studio-baggio-og-v8.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: shareImageAlt
};

export const shareImages = [
  defaultOpenGraphImage,
  { url: "/assets/og/studio-baggio-og-v8-4x3.png", width: 1200, height: 900, type: "image/png", alt: shareImageAlt },
  { url: "/assets/og/studio-baggio-og-v8-1x1.png", width: 1200, height: 1200, type: "image/png", alt: shareImageAlt }
];

// Absolute URLs for structured data, in Google's recommended 16:9, 4:3, 1:1 set.
export const shareImageUrls = shareImages.map((image) => `${siteUrl}${image.url}`);

export const defaultTwitterImage = defaultOpenGraphImage.url;

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${siteUrl}${canonicalPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath
    },
    openGraph: {
      type: "website",
      siteName: "Studio Baggio",
      url,
      title,
      description,
      images: shareImages
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultTwitterImage]
    }
  };
}
