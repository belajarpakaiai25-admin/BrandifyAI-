/**
 * Session-only API key storage.
 * Uses sessionStorage so the key is cleared when the browser tab/session ends.
 * Never persisted to localStorage, IndexedDB, or any server.
 */

const SESSION_KEY = "brandify_session_key";

export function saveApiKey(key: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SESSION_KEY, key);
}

export function getApiKey(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(SESSION_KEY);
}

export function removeApiKey(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(SESSION_KEY);
}

export function hasApiKey(): boolean {
  return !!getApiKey();
}

/**
 * Mask an API key for display.
 * Shows first 8 characters and last 3, masks the rest.
 * Example: AIzaSy••••••••••••••93K
 */
export function maskApiKey(key: string): string {
  if (!key || key.length < 12) return "••••••••••••";
  const prefix = key.slice(0, 8);
  const suffix = key.slice(-3);
  const masked = "•".repeat(Math.min(14, key.length - 11));
  return `${prefix}${masked}${suffix}`;
}
