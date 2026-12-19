import { socialImage } from "@/components/SocialImage";
export const alt = "AI Systems Journal by Adithya S Nair";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return socialImage(true);
}
