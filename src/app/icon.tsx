import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Sekme ikonu: mühür içinde § */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: 64, height: 64, background: "#0f3d33", borderRadius: 32, display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #0f3d33" }}>
        <span style={{ color: "#faf8f4", fontSize: 38, fontStyle: "italic", fontFamily: "serif", marginTop: -2 }}>§</span>
      </div>
    ),
    size
  );
}
