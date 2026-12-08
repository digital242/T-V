import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "FRP and dual laminate pipes for a chlorine plant";

export default function Image() {
  return ogImage("pipe-and-fittings_01_frp-dual-laminate-pipes.jpg");
}
