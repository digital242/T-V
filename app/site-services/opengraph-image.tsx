import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Duct erection on site";

export default function Image() {
  return ogImage("site-work_05_duct-erection.jpg");
}
