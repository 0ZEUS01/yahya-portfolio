const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:", "tel:"]);

export function sanitizeUrl(rawUrl: unknown, fallback = "#"): string {
  const value = typeof rawUrl === "string" ? rawUrl.trim() : "";
  if (!value) {
    return fallback;
  }

  // Allow relative local asset paths like /images/photo.png
  if (value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }

  try {
    const parsed = new URL(value);
    if (ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return value;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function sanitizeEmbedUrl(rawUrl: unknown): string | undefined {
  const value = typeof rawUrl === "string" ? rawUrl.trim() : "";
  if (!value) {
    return undefined;
  }

  if (/^\/(?!\/).*\.(mp4|webm|ogv)(?:[?#]|$)/i.test(value)) return value;

  try {
    const parsed = new URL(value);
    if (parsed.protocol === "https:") {
      return value;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function requireNonEmptyString(
  value: unknown,
  fieldName: string
): string {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) {
    throw new Error(`Invalid portfolio content: missing required "${fieldName}"`);
  }
  return text;
}