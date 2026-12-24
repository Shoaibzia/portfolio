import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = "Muhammad Shoaib Zia | Next.js Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK_800 = "#0b2545";
const INK_700 = "#123561";
const LINE = "#21507f";
const PAPER = "#eef3f8";
const MUTED = "#7d93b3";
const COPPER = "#e8a33d";

export default function OpengraphImage() {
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
          justifyContent: "space-between",
          border: `2px solid ${LINE}`,
          background: `linear-gradient(180deg, ${INK_700}, ${INK_800})`,
          padding: 56,
        }}
      >
        {/* corner marks, like the .sheet style on the site */}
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
            fontSize: 26,
            letterSpacing: 4,
            color: MUTED,
          }}
        >
          {profile.location.toUpperCase()}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.05,
              color: PAPER,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 40,
              marginTop: 16,
              color: COPPER,
            }}
          >
            {profile.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              maxWidth: 780,
            }}
          >
            {profile.stack.map((s) => (
              <div
                key={s}
                style={{
                  display: "flex",
                  border: `1px solid ${LINE}`,
                  padding: "8px 16px",
                  fontSize: 24,
                  color: MUTED,
                }}
              >
                {s}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: MUTED }}>
            shoaibziadev.vercel.app
          </div>
        </div>
      </div>
    </div>,
    { ...size },
  );
}
