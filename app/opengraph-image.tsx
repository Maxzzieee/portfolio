import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Max Ng Yew Jin — Marketing Professional & Systems Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#1A1A2E",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Accent bar */}
        <div
          style={{
            width: "60px",
            height: "6px",
            background: "#E94560",
            borderRadius: "3px",
            marginBottom: "40px",
          }}
        />

        {/* Name */}
        <div
          style={{
            fontSize: "64px",
            fontWeight: "700",
            color: "#FFFFFF",
            lineHeight: 1.1,
            marginBottom: "20px",
          }}
        >
          Max Ng Yew Jin
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: "28px",
            color: "#E94560",
            marginBottom: "32px",
          }}
        >
          Turning Marketing Questions Into Revenue Systems
        </div>

        {/* Location */}
        <div
          style={{
            fontSize: "20px",
            color: "#B0B0B0",
          }}
        >
          Singapore · Marketing · Systems · Growth
        </div>
      </div>
    ),
    { ...size }
  );
}
