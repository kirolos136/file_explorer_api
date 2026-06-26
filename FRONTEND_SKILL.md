# Frontend Skill — File Explorer API Dashboard

## What you are building
A React single-page dashboard that consumes a local Node.js REST API.
The app has NO backend of its own — it only fetches from `http://localhost:3000`.
Use Vite as the build tool (`npm create vite@latest`).

---

## Tech stack (strict — do not substitute)
- React 18 (functional components + hooks only, no class components)
- Vite
- Plain CSS modules (one `.module.css` per component) — no Tailwind, no styled-components
- No UI component libraries (no MUI, no Ant Design, no shadcn)
- `fetch()` for all HTTP calls — no axios

---

## Visual design direction

**Aesthetic:** Dark terminal/developer tool. Think VS Code sidebar meets a
monitoring dashboard. Not a generic SaaS landing page.

**Palette (exact hex values — use these only):**
```
--bg-base:       #0f1117   (page background)
--bg-surface:    #1a1d27   (cards, panels)
--bg-elevated:   #222639   (hover states, inputs)
--accent:        #7c6af7   (primary purple — buttons, active states, highlights)
--accent-dim:    #3d3580   (accent backgrounds, badges)
--text-primary:  #e8e8f0   (headings, values)
--text-secondary:#8b8fa8   (labels, metadata)
--text-muted:    #4a4d63   (placeholders, borders)
--success:       #4ade80   (online status, success)
--warning:       #facc15   (warnings)
--danger:        #f87171   (errors)
--border:        #2a2d3e   (all borders: 1px solid)
```

**Typography:**
```
Display/headings : 'JetBrains Mono', monospace  (load from Google Fonts)
Body/labels      : 'Inter', sans-serif          (load from Google Fonts)
```

**Layout rules:**
- Sidebar navigation: 220px fixed left, full height, `--bg-surface`
- Main content: fills remaining width, padding 32px
- Cards: `--bg-surface`, `1px solid var(--border)`, `border-radius: 8px`, padding 24px
- Stat numbers: JetBrains Mono, 32px, `--text-primary`
- All labels: Inter, 12px uppercase, letter-spacing 0.08em, `--text-secondary`
- Transitions: `all 0.15s ease` on interactive elements only

**Signature element:** Every data value that comes from the API animates
from 0 to its final value on load (number counter animation using
`requestAnimationFrame`). This signals "live data" to the developer.

---

## App structure

```
src/
  components/
    Sidebar.jsx          + Sidebar.module.css
    StatusBar.jsx        + StatusBar.module.css   (top bar: server online/offline)
    SystemPanel.jsx      + SystemPanel.module.css
    FilesPanel.jsx       + FilesPanel.module.css
    ReadPanel.jsx        + ReadPanel.module.css
    SearchPanel.jsx      + SearchPanel.module.css
    StatsPanel.jsx       + StatsPanel.module.css
  hooks/
    useApi.js            (shared fetch hook)
  App.jsx
  App.module.css
  main.jsx
  index.css             (CSS variables + resets only)
```

---

## Routing
No React Router. Use a single `activePanel` state in `App.jsx`.
Sidebar items set `activePanel`. App renders the matching panel component.

```jsx
const [activePanel, setActivePanel] = useState('system');
```

---

## useApi hook (implement exactly this shape)
```js
// src/hooks/useApi.js
import { useState, useCallback } from 'react';

export const useApi = () => {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const call = useCallback(async (url) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, call };
};
```

---

## API endpoints + exact response shapes

### GET http://localhost:3000/system
```json
{
  "platform": "linux",
  "arch": "x64",
  "totalMem": 16000000000,
  "freeMem": 8000000000,
  "hostname": "my-machine",
  "cpu": [{ "model": "Intel...", "speed": 2400 }]
}
```
Display: stat cards for platform, arch, hostname, CPU model, total memory
(convert bytes → GB), free memory (convert bytes → GB).

### GET http://localhost:3000/files?dir=./
```json
[
  { "name": "index.js", "sizeBytes": 1024, "isDirectory": false, "extension": ".js" },
  { "name": "src",      "sizeBytes": 4096, "isDirectory": true,  "extension": "" }
]
```
Display: a file-tree-style list. Folders first, then files. Show an icon
per extension (use a simple emoji or inline SVG map — `.js` → 📄, folder → 📁).
Include a text input at the top so the user can type a different `dir` and
re-fetch.

### GET http://localhost:3000/read?file=notes.txt
```json
{ "filename": "notes.txt", "content": "Hello from notes!", "sizeBytes": 18 }
```
Display: a filename input + "Read" button. Show file content in a
`<pre>` block styled as a code editor (monospace, dark bg, line numbers).

### GET http://localhost:3000/search?dir=./&ext=.js
```json
{ "filesWithSameExt": ["index.js", "server.js"] }
```
Display: two inputs (dir + extension). Results as a flat list with file
path and a colored badge showing the extension.

### GET http://localhost:3000/stats
```json
{ "totalRequests": 42 }
```
Display: one large animated stat card showing total requests.
Auto-refresh every 5 seconds using `setInterval` inside `useEffect`.

---

## Error and loading states (required for every panel)
- Loading: show a pulsing skeleton placeholder (CSS animation), not a spinner
- Error: red banner with the error message + a "Retry" button that re-calls the API
- Empty: a muted message "No data yet — click fetch to load"

---

## CORS note
The Node.js backend must have this header on every response for the React
dev server to talk to it:
```
Access-Control-Allow-Origin: *
```
Add `res.setHeader('Access-Control-Allow-Origin', '*')` at the top of the
`http.createServer` callback in `index.js`, before any route logic.

---

## What NOT to do
- Do not use any CSS framework
- Do not use React Router
- Do not hardcode any data — every value must come from a real fetch call
- Do not use class components
- Do not add authentication
- Do not create a proxy — call `http://localhost:3000` directly
