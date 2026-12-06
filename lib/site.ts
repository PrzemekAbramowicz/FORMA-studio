import type { Metadata } from "next";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const asset = (path: `/${string}`) => `${basePath}${path}`;

export function pageMetadata(
  title: string,
  description: string,
  path: `/${string}`,
  photo?: string,
): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName: "FORMA Studio",
      title,
      description,
      ...(process.env.NEXT_PUBLIC_SITE_URL && { url: asset(path) }),
      images: [
        {
          url: photo ? asset(`/images/${photo}-1280.webp`) : asset("/og.jpg"),
          ...(photo ? {} : { width: 1200, height: 630 }),
          alt: photo ? `Koncepcja wnętrza – ${title}` : "FORMA Studio – jasne wnętrze mieszkalne",
        },
      ],
    },
  };
}

export const sharedMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "FORMA Studio", template: "%s | FORMA Studio" },
  robots: { index: false, follow: false },
  icons: { icon: asset("/favicon.svg") },
};
