import { cacheLife } from "next/cache";

/** Current year for the copyright line, cached and refreshed daily so it never goes stale. */
export default async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
