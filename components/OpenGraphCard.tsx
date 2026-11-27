import React from "react";
import { siteConfig } from "@/data/site";

/**
 * Shared 1200×630 social preview layout.
 * Rendered by app/opengraph-image.tsx and app/twitter-image.tsx.
 */
export function OpenGraphCard() {
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#080D17",
        backgroundImage:
          "radial-gradient(circle at 78% 12%, rgba(57, 189, 245, 0.20), transparent 52%), radial-gradient(circle at 8% 92%, rgba(117, 221, 255, 0.08), transparent 45%)",
        padding: "72px",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          backgroundImage:
            "linear-gradient(90deg, #39BDF5, #75DDFF, rgba(57,189,245,0))",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 38,
            fontWeight: 700,
            color: "#EDF5FF",
            letterSpacing: "-0.02em",
          }}
        >
          <span>AAN</span>
          <span style={{ color: "#39BDF5" }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            border: "1px solid rgba(57,189,245,0.3)",
            backgroundColor: "rgba(57,189,245,0.08)",
            borderRadius: "999px",
            padding: "8px 18px",
            fontSize: 18,
            color: "#75DDFF",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Personal Digital Hub
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            fontSize: 22,
            color: "#39BDF5",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {siteConfig.title.en}
        </div>
        <div
          style={{
            fontSize: 70,
            fontWeight: 800,
            color: "#EDF5FF",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {siteConfig.name.en}
        </div>
        <div
          style={{
            fontSize: 25,
            color: "#93A4BA",
            maxWidth: "900px",
            lineHeight: 1.45,
          }}
        >
          {siteConfig.bio.en}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(151,183,220,0.18)",
          paddingTop: "24px",
          fontSize: 20,
          color: "#93A4BA",
        }}
      >
        <span>{siteConfig.location.en}</span>
        <span style={{ color: "#75DDFF" }}>
          Engineering · Software · Products
        </span>
      </div>
    </div>
  );
}
