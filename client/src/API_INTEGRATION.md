# API Integration Reference

Every backend call originates from `http://localhost:3000` via the shared `useApi`
hook (`src/hooks/useApi.js:8-16`), which wraps `fetch()` and returns `{ data, loading, error, call }`.

---

## Shared Infrastructure: `useApi` Hook

| File | Path |
|------|------|
| `useApi.js` | `src/hooks/useApi.js` |

```js
const call = async (url) => {
  setLoading(true);
  setError(null);
  const res = await fetch(url);
  const json = await res.json();
  setData(json);
};
```

All six panels below destructure `{ data, loading, error, call }` from this hook
and invoke `call(url)` to fire a request.

---

## 1. `GET /system` — StatusBar

| Field | Value |
|-------|-------|
| **File** | `src/components/StatusBar.jsx` |
| **URL called** | `http://localhost:3000/system` (line 16) |
| **Trigger** | On mount and every 30 seconds via `setInterval` (line 11) |
| **Response used** | Any successful response sets `isOnline = true`; any error sets `isOnline = false` (lines 19-25) |
| **Renders** | A colored dot (green/red) + "Server Online" / "Server Offline" label + timestamp (lines 28-41) |

---

## 2. `GET /system` — SystemPanel

| Field | Value |
|-------|-------|
| **File** | `src/components/SystemPanel.jsx` |
| **URL called** | `http://localhost:3000/system` (line 57) |
| **Trigger** | On mount (line 56-58); also on "Refresh" button click (line 103) and "Retry" (line 83) |
| **Response used** | `data.platform`, `data.arch`, `data.hostname`, `data.cpu[0].model`, `data.totalMem`, `data.freeMem`, `data.cpu[*].speed` (lines 108-126) |
| **Processing** | `totalMem`/`freeMem` converted bytes→GB via `animateBytes`; numeric CPU speed animated via `animateValue`; string fields set directly (lines 33-43) |
| **Renders** | Six `StatCard` components in a grid (lines 107-114); multi-core CPU details below (lines 115-127) |

---

## 3. `GET /files?dir=<path>` — FilesPanel

| Field | Value |
|-------|-------|
| **File** | `src/components/FilesPanel.jsx` |
| **URL called** | `http://localhost:3000/files?dir=<encoded_path>` (line 49) |
| **Trigger** | On mount with default `dir = './'` (line 46, 52-54); on "Go" button form submit (lines 56-59); on "Retry" (line 96) |
| **Response used** | Expects array of objects: `{ name, sizeBytes, isDirectory, extension }`. Split into `dirs` and `fileItems` by `isDirectory` (lines 61-63) |
| **Processing** | `sizeBytes` formatted B/KB/MB via `formatSize` (lines 27-31); file icon chosen by extension map `FILE_ICONS` (lines 5-25) |
| **Renders** | Sortable-style list: folders first, then files. Each row = icon + name + size + extension badge (lines 102-116) |

---

## 4. `GET /read?file=<name>` — ReadPanel

| Field | Value |
|-------|-------|
| **File** | `src/components/ReadPanel.jsx` |
| **URL called** | `http://localhost:3000/read?file=<encoded_filename>` (line 11) |
| **Trigger** | On "Read" button form submit (lines 14-17); on "Retry" (line 53) |
| **Response used** | `data.filename`, `data.sizeBytes`, `data.content` (lines 64-83) |
| **Processing** | `content` split on newline for line-number rendering (line 20) |
| **Renders** | Metadata bar (filename + size) + `<pre>` code block with line numbers in dark editor theme (lines 62-83) |

---

## 5. `GET /search?dir=<path>&ext=<ext>` — SearchPanel

| Field | Value |
|-------|-------|
| **File** | `src/components/SearchPanel.jsx` |
| **URL called** | `http://localhost:3000/search?dir=<path>&ext=<ext>` (line 13) |
| **Trigger** | On "Search" button form submit (lines 10-14); on "Retry" (line 58) |
| **Response used** | `data.filesWithSameExt` — an array of filename strings (line 16) |
| **Renders** | Result count header + flat list with icon, filename, and extension badge (lines 64-79) |

---

## 6. `GET /stats` — StatsPanel

| Field | Value |
|-------|-------|
| **File** | `src/components/StatsPanel.jsx` |
| **URL called** | `http://localhost:3000/stats` (line 24) |
| **Trigger** | On mount and every 5 seconds via `setInterval` (lines 27-31); on "Retry" (line 63) |
| **Response used** | `data.totalRequests`, `data.uptime` (lines 35, 89) |
| **Processing** | Animated counter via `requestAnimationFrame` from previous→new value (lines 33-38); `uptime` split into minutes/seconds (lines 90-92) |
| **Renders** | Single large centered stat card with animated request count + uptime line auto-refresh badge (lines 80-98) |

---

## Summary Table

| Endpoint | Called By | Panel | Trigger | Key Fields Read |
|----------|-----------|-------|---------|----------------|
| `GET /system` | StatusBar | — | Mount + 30s poll | — (used as health check) |
| `GET /system` | SystemPanel | System | Mount + Refresh | `platform`, `arch`, `hostname`, `cpu[*].model`, `totalMem`, `freeMem` |
| `GET /files` | FilesPanel | Files | Mount + Go + Retry | `[].name`, `[].sizeBytes`, `[].isDirectory`, `[].extension` |
| `GET /read` | ReadPanel | Read File | Read + Retry | `filename`, `sizeBytes`, `content` |
| `GET /search` | SearchPanel | Search | Search + Retry | `filesWithSameExt[]` |
| `GET /stats` | StatsPanel | Stats | Mount + 5s poll + Retry | `totalRequests`, `uptime` |
