import { ImageResponse } from "next/og";
import { join } from "node:path";
import sharp from "sharp";
import { profile } from "@/content/story";

async function png(name: string, width: number) {
  const file = join(process.cwd(), "public", "images", name + ".webp");
  return "data:image/png;base64," + (await sharp(file).resize(width).png().toBuffer()).toString("base64");
}

export async function socialImage(journal = false) {
  const [sky, avatar] = await Promise.all([png("kerala-backwaters", 1200), png("adithya-avatar", 425)]);
  return new ImageResponse(
    <div
      style={{
        width: 1200,
        height: 630,
        display: "flex",
        color: "#142f3a",
        background: "#d9ecf1",
        position: "relative",
      }}
    >
      {/* ImageResponse renders embedded PNG data directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={sky} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatar}
        width={425}
        height={531}
        alt=""
        style={{ position: "absolute", bottom: 0, right: 60 }}
      />
      <div style={{ display: "flex", flexDirection: "column", position: "absolute", top: 165, left: 64 }}>
        <span style={{ fontSize: 30 }}>{journal ? profile.name : "Kottayam, Kerala"}</span>
        <strong style={{ fontSize: journal ? 74 : 87, lineHeight: 1.25, letterSpacing: "-0.055em" }}>
          {journal ? "AI Systems Journal" : profile.name}
        </strong>
        <span style={{ fontSize: 35 }}>{journal ? "Memory, evaluation and AI agents" : profile.role}</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
