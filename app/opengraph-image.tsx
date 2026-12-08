import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "THERMODRAIN Tanks & Vessels: FRP sodium hypochlorite tank";

export default function Image() {
  return ogImage("storage-tanks_01_sodium-hypochlorite-tank.jpg");
}
