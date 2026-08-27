/**
 * Recent Creations storage using IndexedDB for image blobs
 * and localStorage for metadata index.
 * API key is NEVER stored here.
 */

import type { RecentCreation } from "@/types";

const META_KEY = "brandify_recent_meta";
const DB_NAME = "brandify_db";
const DB_VERSION = 1;
const STORE_NAME = "logo_previews";
const MAX_CREATIONS = 12;

// ─── IndexedDB helpers ────────────────────────────────────────────────────────

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveImageBlob(id: string, imageData: string, mimeType: string): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put({ id, imageData, mimeType });
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.warn("Failed to save image to IndexedDB:", err);
  }
}

async function getImageBlob(id: string): Promise<{ imageData: string; mimeType: string } | null> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const request = store.get(id);
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.warn("Failed to read image from IndexedDB:", err);
    return null;
  }
}

async function deleteImageBlob(id: string): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
  } catch {
    // silent
  }
}

// ─── Metadata helpers ─────────────────────────────────────────────────────────

function loadMeta(): RecentCreation[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(META_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveMeta(creations: RecentCreation[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(META_KEY, JSON.stringify(creations));
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function saveRecentCreation(
  brandName: string,
  logoImageData: string,
  logoMimeType: string,
  category?: string
): Promise<string> {
  const id = `creation-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const previewId = `preview-${id}`;

  await saveImageBlob(previewId, logoImageData, logoMimeType);

  const meta = loadMeta();
  const newEntry: RecentCreation = {
    id,
    brandName,
    logoPreviewId: previewId,
    selectedMockupCategory: category as RecentCreation["selectedMockupCategory"],
    createdAt: Date.now(),
  };

  const updated = [newEntry, ...meta].slice(0, MAX_CREATIONS);
  saveMeta(updated);

  // Clean up orphaned blobs for removed entries
  const removedEntries = meta.slice(MAX_CREATIONS);
  for (const entry of removedEntries) {
    await deleteImageBlob(entry.logoPreviewId);
  }

  return id;
}

export function getRecentCreationsMeta(): RecentCreation[] {
  return loadMeta();
}

export async function getRecentCreationImage(
  previewId: string
): Promise<{ imageData: string; mimeType: string } | null> {
  return getImageBlob(previewId);
}

export async function deleteRecentCreation(id: string): Promise<void> {
  const meta = loadMeta();
  const entry = meta.find((e) => e.id === id);
  if (entry) {
    await deleteImageBlob(entry.logoPreviewId);
  }
  saveMeta(meta.filter((e) => e.id !== id));
}

export async function clearAllCreations(): Promise<void> {
  const meta = loadMeta();
  for (const entry of meta) {
    await deleteImageBlob(entry.logoPreviewId);
  }
  saveMeta([]);
}
