import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "FRP HCl storage tanks";

export default function Image() {
  return ogImage("storage-tanks_05_hcl-storage-tank.jpg");
}
