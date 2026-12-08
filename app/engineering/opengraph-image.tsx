import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "FRP catholyte blowdown tank";

export default function Image() {
  return ogImage("storage-tanks_06_catholyte-blowdown-tank.jpg");
}
