import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = "Muhammad Shoaib Zia | Next.js Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK_800 = "#0b2545";
const LINE = "#21507f";
const PAPER = "#eef3f8";
const MUTED = "#7d93b3";
const COPPER = "#e8a33d";

export default function OpengraphImage() {
  const [first, ...rest] = profile.name.split(" ");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: INK_800,
        padding: 40,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: `2px solid ${LINE}`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -2,
            left: -2,
            width: 32,
            height: 32,
            borderTop: `4px solid ${COPPER}`,
            borderLeft: `4px solid ${COPPER}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -2,
            right: -2,
            width: 32,
            height: 32,
            borderBottom: `4px solid ${COPPER}`,
            borderRight: `4px solid ${COPPER}`,
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 4,
            color: MUTED,
          }}
        >
          {profile.location.toUpperCase()}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: 28,
            fontSize: 92,
            fontWeight: 700,
            lineHeight: 1.05,
            color: PAPER,
          }}
        >
          <div style={{ display: "flex" }}>{first}</div>
          <div style={{ display: "flex" }}>{rest.join(" ")}</div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 40,
            color: COPPER,
          }}
        >
          {profile.role}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 26,
            color: MUTED,
          }}
        >
          {profile.stack.slice(0, 3).join("  ·  ")}
        </div>
      </div>
    </div>,
    { ...size },
  );
}
