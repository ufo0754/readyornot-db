import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "Ready or Not DB — S-Rank Checklist, Soft Objectives & Loadout Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 76,
        color: "#f1f5f9",
        backgroundColor: "#090d14",
        justifyContent: "space-between",
        borderLeft: "22px solid #3b82f6",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", color: "#f59e0b", fontSize: 28, letterSpacing: 4, fontWeight: 700 }}>
        TACTICAL COMPANION · STEAM APP 1144200
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 94, fontWeight: 700, letterSpacing: -3 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#cbd5e1", fontSize: 38 }}>
          32-Mission S-Rank Checklist · Soft Objectives · Loadout Builder
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#94a3b8" }}>
        readyornotdb.com
        <div style={{ display: "flex", marginLeft: 32, flexGrow: 1, height: 3, backgroundColor: "#1d4ed8" }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 34,
              marginLeft: 10,
              backgroundColor: i % 2 === 0 ? "#3b82f6" : "#f59e0b",
              transform: "skewX(-20deg)",
            }}
          />
        ))}
      </div>
    </div>,
    size
  );
}
