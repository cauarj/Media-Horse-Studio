"use client";

import { useCallback, useEffect, useState } from "react";
import { ClientMedia, ClientMediaUpdate } from "./types";
import { MOCK_MEDIA } from "./mock-media";

const STORAGE_KEY = "media-horse-client-media";

function readAll(): ClientMedia[] {
  if (typeof window === "undefined") return MOCK_MEDIA;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as ClientMedia[];
    } catch {
      return MOCK_MEDIA;
    }
  }
  return MOCK_MEDIA;
}

function writeAll(media: ClientMedia[]): { ok: true } | { ok: false; error: string } {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(media));
    return { ok: true };
  } catch (e) {
    const isQuota =
      e instanceof DOMException &&
      (e.code === 22 ||
        e.code === 1014 ||
        e.name === "QuotaExceededError" ||
        e.name === "NS_ERROR_DOM_QUOTA_REACHED");
    return {
      ok: false,
      error: isQuota
        ? "Browser storage is full. Remove or archive existing images before uploading more."
        : "Could not save media. Please try again.",
    };
  }
}

export function useClientMedia(clientId?: string) {
  const [allMedia, setAllMedia] = useState<ClientMedia[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setAllMedia(readAll());
    setIsLoaded(true);
  }, []);

  const persist = useCallback((next: ClientMedia[]) => {
    const result = writeAll(next);
    if (!result.ok) {
      setError(result.error);
      return false;
    }
    setError(null);
    setAllMedia(next);
    return true;
  }, []);

  const media = clientId
    ? allMedia.filter((m) => m.client_id === clientId)
    : allMedia;

  const addMedia = useCallback(
    (input: {
      client_id: string;
      file_path: string;
      original_filename: string;
    }) => {
      const now = new Date();
      const newItem: ClientMedia = {
        id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        client_id: input.client_id,
        file_path: input.file_path,
        original_filename: input.original_filename,
        image_type: "other",
        usage_status: "available",
        priority: "medium",
        notes: "",
        is_preferred: false,
        uploaded_at: now,
        last_used_at: null,
        created_at: now,
        updated_at: now,
      };
      const current = readAll();
      return persist([...current, newItem]);
    },
    [persist]
  );

  const updateMedia = useCallback(
    (id: string, patch: ClientMediaUpdate) => {
      const current = readAll();
      const next = current.map((m) => {
        if (m.id !== id) return m;
        const updated: ClientMedia = {
          ...m,
          ...patch,
          updated_at: new Date(),
        };
        if (patch.usage_status === "used" && m.usage_status !== "used") {
          updated.last_used_at = new Date();
        }
        return updated;
      });
      return persist(next);
    },
    [persist]
  );

  const setPreferred = useCallback(
    (id: string, clientIdForScope: string) => {
      const current = readAll();
      const next = current.map((m) => {
        if (m.client_id !== clientIdForScope) return m;
        const isTarget = m.id === id;
        return {
          ...m,
          is_preferred: isTarget,
          updated_at: new Date(),
        };
      });
      return persist(next);
    },
    [persist]
  );

  const clearPreferred = useCallback(
    (clientIdForScope: string) => {
      const current = readAll();
      const next = current.map((m) => {
        if (m.client_id !== clientIdForScope) return m;
        if (!m.is_preferred) return m;
        return { ...m, is_preferred: false, updated_at: new Date() };
      });
      return persist(next);
    },
    [persist]
  );

  const deleteMedia = useCallback(
    (id: string) => {
      const current = readAll();
      return persist(current.filter((m) => m.id !== id));
    },
    [persist]
  );

  const dismissError = useCallback(() => setError(null), []);

  return {
    media,
    allMedia,
    isLoaded,
    error,
    addMedia,
    updateMedia,
    setPreferred,
    clearPreferred,
    deleteMedia,
    dismissError,
  };
}
