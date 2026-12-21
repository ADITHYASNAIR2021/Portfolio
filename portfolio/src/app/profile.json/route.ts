import { directory, discoveryHeaders } from "@/content/discovery";
export const dynamic = "force-static";
export function GET() {
  return Response.json(directory, { headers: discoveryHeaders });
}
