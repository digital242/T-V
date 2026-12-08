import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Gum reaction vessel being lifted by crane";

export default function Image() {
  return ogImage("process-reaction-vessels_04_gum-reaction-vessel.jpg");
}
