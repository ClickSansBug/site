import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { ogImage } from "@/config/content/og";

// Sharing image generated in code (architecture.md › Fichiers spéciaux facultatifs retenus).
export const alt = ogImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const regular = await readFile(join(process.cwd(), "public/fonts/og/SchibstedGrotesk-Regular.ttf"));
const bold = await readFile(join(process.cwd(), "public/fonts/og/SchibstedGrotesk-Bold.ttf"));

export default function OpengraphImage() {
  const { colors, metrics } = ogImage;
  const [start, accent, end] = ogImage.logo;
  return new ImageResponse(
    (
      <div
        // integration-allow: next/og only renders inline styles (values of the design tokens, content/og.ts)
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: metrics.margin,
          background: colors.background,
          color: colors.text,
          fontFamily: ogImage.fontFamily,
        }}
      >
        {/* integration-allow: next/og only renders inline styles */}
        <div style={{ display: "flex", fontSize: metrics.logoSize, fontWeight: 700 }}>
          {start}
          {/* integration-allow: next/og only renders inline styles */}
          <span style={{ color: colors.accent }}>{accent}</span>
          {end}
        </div>
        {/* integration-allow: next/og only renders inline styles */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* integration-allow: next/og only renders inline styles */}
          <div style={{ display: "flex", flexDirection: "column", fontSize: metrics.titleSize, fontWeight: 700, lineHeight: 1 }}>
            <span>{ogImage.titleStart}</span>
            {/* integration-allow: next/og only renders inline styles */}
            <span style={{ color: colors.accent }}>{ogImage.titleEnd}</span>
          </div>
          {/* integration-allow: next/og only renders inline styles */}
          <div style={{ marginTop: metrics.subtitleGap, fontSize: metrics.subtitleSize, fontWeight: 400 }}>
            {ogImage.subtitle}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: ogImage.fontFamily, data: regular, style: "normal", weight: 400 },
        { name: ogImage.fontFamily, data: bold, style: "normal", weight: 700 },
      ],
    },
  );
}
