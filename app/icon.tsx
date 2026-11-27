import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0D1625",
          border: "2px solid rgba(57,189,245,0.45)",
          borderRadius: "14px",
          color: "#EDF5FF",
          fontSize: "24px",
          fontWeight: 700,
          letterSpacing: "-1.5px",
          fontFamily: "sans-serif",
        }}
      >
        AAN<span style={{ color: "#39BDF5" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
