import { cacheLife } from "next/cache";

export async function getLatestVersion(name: string): Promise<string | null> {
  "use cache";

  try {
    const response = await fetch(`https://registry.npmjs.org/${name}/latest`, {
      signal: AbortSignal.timeout(5000),
    });

    if (response.ok) {
      const { version } = (await response.json()) as { version: string };
      cacheLife("days");
      return version;
    }
  } catch {}

  cacheLife("minutes");
  return null;
}
