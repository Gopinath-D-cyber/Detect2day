/**
 * JSON Storage Module for Detect2night.
 * Syncs with data/store.json via /api/store when served by server.js,
 * and falls back cleanly to static data/store.json + browser JSON localStorage.
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "brainstormdf_json_store_v1";
  const API_URL = "/api/store";
  const STATIC_JSON_URL = "./data/store.json";

  let storageMode = "json-local";
  let activeUserId = null;
  const cloudTable = (global.DETECT2DAY_SUPABASE || {}).dataTable || "detect2night_user_data";

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function isValidStore(data) {
    return Boolean(
      data &&
      typeof data === "object" &&
      Array.isArray(data.cases) &&
      Array.isArray(data.evidence) &&
      Array.isArray(data.timeline) &&
      Array.isArray(data.threats)
    );
  }

  function normalizeStore(data) {
    if (!Array.isArray(data.phishingScans)) {
      data.phishingScans = clone(global.BRAINSTORMDF_SEED.phishingScans || []);
    }
    return data;
  }

  function readLocalJson() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return isValidStore(parsed) ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function writeLocalJson(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  async function init() {
    if (global.location && global.location.protocol.startsWith("http")) {
      try {
        const res = await fetch(API_URL, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (isValidStore(data)) {
            storageMode = "json-file";
            const normalized = normalizeStore(data);
            writeLocalJson(normalized);
            return normalized;
          }
        }
      } catch (_) {}

      const local = readLocalJson();
      if (local) {
        storageMode = "json-static";
        return normalizeStore(local);
      }

      try {
        const staticRes = await fetch(STATIC_JSON_URL, { cache: "no-store" });
        if (staticRes.ok) {
          const staticData = await staticRes.json();
          if (isValidStore(staticData)) {
            storageMode = "json-static";
            const normalized = normalizeStore(staticData);
            writeLocalJson(normalized);
            return normalized;
          }
        }
      } catch (_) {}
    }

    const localFallback = readLocalJson();
    if (localFallback) {
      storageMode = "json-local";
      return normalizeStore(localFallback);
    }

    const seed = clone(global.BRAINSTORMDF_SEED);
    storageMode = "json-local";
    writeLocalJson(seed);
    return seed;
  }

  async function initForUser(userId) {
    activeUserId = userId;
    const client = global.Detect2nightAuth && global.Detect2nightAuth.client;
    if (!client || !userId) return init();
    const { data, error } = await client.from(cloudTable).select("data").eq("user_id", userId).maybeSingle();
    if (error) throw error;
    if (data && isValidStore(data.data)) {
      storageMode = "supabase";
      const normalized = normalizeStore(data.data);
      writeLocalJson(normalized);
      return normalized;
    }
    const seed = clone(global.BRAINSTORMDF_SEED);
    storageMode = "supabase";
    const { error: insertError } = await client.from(cloudTable).upsert({ user_id: userId, data: seed, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
    if (insertError) throw insertError;
    writeLocalJson(seed);
    return seed;
  }

  async function save(state) {
    writeLocalJson(state);
    if (activeUserId && global.Detect2nightAuth && global.Detect2nightAuth.client) {
      const { error } = await global.Detect2nightAuth.client.from(cloudTable).upsert({ user_id: activeUserId, data: state, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
      if (error) throw error;
      storageMode = "supabase";
      return { ok: true, mode: storageMode };
    }
    if (storageMode === "supabase") return { mode: storageMode, label: "Supabase · Cloud Sync" };
    if (storageMode === "json-file") {
      try {
        const res = await fetch(API_URL, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(state)
        });
        if (res.ok) {
          return { ok: true, mode: storageMode };
        }
      } catch (_) {}
    }
    return { ok: true, mode: storageMode };
  }

  async function reset() {
    const fresh = clone(global.BRAINSTORMDF_SEED);
    await save(fresh);
    return fresh;
  }

  function exportJson(state, filename) {
    const content = JSON.stringify(state, null, 2);
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || "detect2night-store.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function importJson(file) {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!isValidStore(parsed)) {
      throw new Error("Invalid Detect2night JSON store format.");
    }
    await save(parsed);
    return parsed;
  }

  function getModeInfo() {
    if (storageMode === "supabase") return { mode: storageMode, label: "Supabase · Cloud Sync" };
    if (storageMode === "json-file") {
      return { mode: storageMode, label: "JSON Module · store.json" };
    }
    if (storageMode === "json-static") {
      return { mode: storageMode, label: "JSON Module · Browser Store" };
    }
    return { mode: storageMode, label: "JSON Module · Local Store" };
  }

  global.JsonStorage = {
    init,
    initForUser,
    save,
    reset,
    exportJson,
    importJson,
    getModeInfo
  };
})(window);
