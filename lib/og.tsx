import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

/** 1200×630 social image: the page's hero photo with the logo on a white strip. */
export async function ogImage(file: string) {
  const [photo, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/images", file)),
    readFile(join(process.cwd(), "public/images/brand_logo-thermodrain-process-systems_navy.png")),
  ]);
  const ext = file.endsWith(".png") ? "png" : "jpeg";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/${ext};base64,${photo.toString("base64")}`} width={1200} height={500} style={{ objectFit: "cover", width: 1200, height: 500 }} alt="" />
        <div style={{ height: 130, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 56px", borderTop: "4px solid #FECB00" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={290} height={89} alt="" />
          <div style={{ display: "flex", fontSize: 26, color: "#2E4176", fontWeight: 600, letterSpacing: "0.3em" }}>TANKS &amp; VESSELS</div>
        </div>
      </div>
    ),
    ogSize
  );
}
