import { ImageResponse } from "next/og";
import { IconArt } from "@/lib/iconArt";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ size: "192" }, { size: "512" }, { size: "maskable" }];
}

export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const { size } = await params;
  const maskable = size === "maskable";
  const px = maskable ? 512 : size === "192" ? 192 : 512;
  return new ImageResponse(<IconArt size={px} padded={maskable} />, { width: px, height: px });
}
