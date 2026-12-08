import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Paragraf Hukuk Ortaklığı";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, background: "#faf8f4", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, position: "relative", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", right: 40, top: -120, fontSize: 720, color: "#dde9e2", fontStyle: "italic", fontFamily: "serif", lineHeight: 1 }}>§</div>
        <div style={{ display: "flex", color: "#5b6661", fontSize: 22, letterSpacing: 6, textTransform: "uppercase" }}>{`${site.fullName} · ${site.city}`}</div>
        <div style={{ display: "flex", flexDirection: "column", color: "#16201c", fontSize: 104, lineHeight: 0.95, letterSpacing: -4, fontWeight: 400, fontFamily: "serif" }}>
          <span>Karmaşık dosyalar,</span>
          <span style={{ color: "#0f3d33", fontStyle: "italic" }}>açık stratejiler.</span>
        </div>
        <div style={{ display: "flex", color: "#16201c", opacity: 0.6, fontSize: 26 }}>Ticaret · Ceza · Kurumsal Uyum · Birleşme ve Satın Alma</div>
      </div>
    ),
    size
  );
}
