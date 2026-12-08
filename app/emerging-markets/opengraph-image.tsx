import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "FRP blower with PPS ducting";

export default function Image() {
  return ogImage("solar-semi-conductor_01_frp-blower-with-pps-ducting.jpg");
}
