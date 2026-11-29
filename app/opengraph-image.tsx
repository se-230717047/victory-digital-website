import { ImageResponse } from "next/og";

export const alt = "Victory Digital — Growth systems for course creators and service businesses";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px 84px",
          backgroundColor: "#f3efe7",
          color: "#15140f",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #d3cbbb",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "999px",
                backgroundColor: "#2433d6",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#4b473e",
              }}
            >
              Victory Digital · Growth Studio
            </span>
          </div>
          <span style={{ fontSize: "22px", color: "#4b473e" }}>victorydgtl.com</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 600,
              letterSpacing: "-0.035em",
              lineHeight: 1.02,
              color: "#15140f",
            }}
          >
            Victory Digital
          </div>
          <div
            style={{
              fontSize: "34px",
              lineHeight: 1.35,
              color: "#4b473e",
              maxWidth: "920px",
            }}
          >
            Growth systems for course creators and service businesses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #15140f",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#2433d6",
            fontWeight: 600,
          }}
        >
          <span>Meta Ads · AI Agents · Local SEO</span>
          <span style={{ color: "#4b473e", fontWeight: 400 }}>hello@victorydgtl.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
