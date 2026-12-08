import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "ECTFE + FRP duct";

export default function Image() {
  return ogImage("ducting_01_duct.jpg");
}
