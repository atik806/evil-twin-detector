import { release } from "@/lib/release";

export const dynamic = "force-static";

/** The app reads this when the user taps "Check for updates". Do not rename these fields: old app versions need them. */
export function GET() {
  const { version, versionCode, size, changes } = release;
  return Response.json({ version, versionCode, size, changes });
}
