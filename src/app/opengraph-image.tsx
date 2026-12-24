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
          backgroundColor: "#FFFFFF",
          padding: "64px 72px",
          color: "#09090B",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: "#09090B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 999,
                backgroundColor: "#E14D2A",
              }}
            />
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.03em" }}>
            talefoot
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            Every place has a story. Find yours.
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 28,
              color: "#52525B",
              lineHeight: 1.35,
            }}
          >
            Location-based community audio trails and interactive exploration.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              backgroundColor: "#09090B",
              color: "#FFFFFF",
              padding: "12px 24px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Explore audio trails
          </div>
          <div
            style={{
              border: "1px solid #E4E4E7",
              color: "#52525B",
              padding: "12px 22px",
              borderRadius: 999,
              fontSize: 19,
              fontWeight: 500,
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
