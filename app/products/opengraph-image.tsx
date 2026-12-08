import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Battery of FRP mixer settlers";

export default function Image() {
  return ogImage("mixer-settlers_01_battery-of-mixer-settler.jpg");
}
