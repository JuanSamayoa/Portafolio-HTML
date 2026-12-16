/**
 * URLs versionadas de tarjetas OpenGraph/Twitter.
 *
 * El parámetro `v` evita que scrapers y redes con caché agresiva sigan
 * mostrando una tarjeta antigua. El archivo físico no cambia de nombre.
 */
export const OG_VERSION = "2";

export function absoluteOgUrl(siteBase: string, path: string): string {
  const base = siteBase.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const separator = normalizedPath.includes("?") ? "&" : "?";
  return `${base}${normalizedPath}${separator}v=${OG_VERSION}`;
}
