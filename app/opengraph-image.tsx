import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";
import { OpenGraphCard } from "@/components/OpenGraphCard";

export const alt = siteConfig.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<OpenGraphCard />, { ...size });
}
