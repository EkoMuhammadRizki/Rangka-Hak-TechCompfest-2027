import type { RangkaHakSession } from "@/lib/types";

export const SESSION_STORAGE_KEY = "rangka-hak:sesi";

export function saveSession(session: RangkaHakSession): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Abaikan jika browser memblokir storage dalam mode privat ketat
  }
}

export function loadSession(): RangkaHakSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "kasusId" in parsed &&
      "ceritaAsli" in parsed &&
      "ringkasan" in parsed
    ) {
      return parsed as RangkaHakSession;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Abaikan error storage
  }
}
