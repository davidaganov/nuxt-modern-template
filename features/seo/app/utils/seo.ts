export const normalizeSiteUrl = (value: unknown = process.env.NUXT_PUBLIC_SITE_URL): string => {
  const str = String(value || "http://localhost:3000").trim()
  if (!str) return "http://localhost:3000"
  return str.endsWith("/") ? str.slice(0, -1) : str
}

export const normalizeUrlPath = (path: string): string => {
  const normalized = (path || "/").replace(/\/{2,}/g, "/")
  return normalized.startsWith("/") ? normalized : `/${normalized}`
}

export const absoluteUrl = (siteUrl: string, path: string): string => {
  const base = normalizeSiteUrl(siteUrl)
  const normalizedPath = normalizeUrlPath(path)
  if (normalizedPath === "/") return base
  return `${base}${normalizedPath}`
}
