import { ImageResponse } from "next/og";

export const alt = "Talefoot — Every place has a story. Find yours.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F5F1E8",
          padding: "64px 72px",
          color: "#202820",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              backgroundColor: "#435C46",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                backgroundColor: "#D97F66",
                border: "4px solid #FAF7F0",
              }}
            />
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em" }}>
            talefoot
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            Every place has a story. Find yours.
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 30,
              color: "#525D50",
              lineHeight: 1.35,
            }}
          >
            Location-based community audio trails and interactive exploration.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              backgroundColor: "#D97F66",
              color: "#FAF7F0",
              padding: "12px 24px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            Explore audio trails
          </div>
          <div
            style={{
              backgroundColor: "#E9D894",
              color: "#202820",
              padding: "12px 24px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Convex + AssemblyAI
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
