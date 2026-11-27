import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, #132238, #080D17 70%)",
          color: "#EDF5FF",
          fontSize: "52px",
          fontWeight: 700,
          letterSpacing: "-3px",
          fontFamily: "sans-serif",
        }}
      >
        AAN<span style={{ color: "#39BDF5" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
