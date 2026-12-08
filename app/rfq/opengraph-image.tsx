import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "PFA coated liquid distributor";

export default function Image() {
  return ogImage("fluoropolymer-coatings_03_liquid-distributor.jpg");
}
