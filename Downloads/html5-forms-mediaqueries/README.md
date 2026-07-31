# HTML5 Input Forms + Media Queries

Covers:
1. **HTML5 Input Forms Demo** — every use case implemented with JS event listeners
2. **Media Queries Examples** — 8 common responsive design patterns

## How to run

Both are plain HTML/CSS/JS — no build step needed. Just open the `index.html`
file in a browser, or serve with a simple local server:

```bash
# from either folder
npx serve .
```

---

## 1. `forms-demo/`

Open `forms-demo/index.html`.

| # | Input Type | Use Case | Event Listener |
|---|-----------|----------|-----------------|
| 1 | text | Live character counter (max 15) | `input` |
| 2 | email | Real-time email format validation | `input` |
| 3 | password | Strength meter + confirm-password match | `input` |
| 4 | number | Age range validation (18–60) | `change` |
| 5 | range | Live slider value display | `input` |
| 6 | date | Must be a future date | `change` |
| 7 | color | Live color preview swatch | `input` |
| 8 | tel | 10-digit phone validation (strips non-digits) | `input` |
| 9 | checkbox | Enable Submit button only after accepting terms | `change` |
| 10 | radio | Show/hide a field based on selected option | `change` |
| 11 | file | Show selected file name and size | `change` |
| 12 | search | Debounced live list filtering (250ms) | `input` |
| 13 | textarea | Live word counter | `input` |
| — | form | Prevent default submit, show success message | `submit` |
| — | form | Reset all custom hint text on reset | `reset` |

All logic lives in `forms-demo/script.js`, with each use case clearly commented.

---

## 2. `media-queries-demo/`

Open `media-queries-demo/index.html` and resize your browser window to see
each example react live.

| # | Example | Media Query Technique |
|---|---------|------------------------|
| 1 | Breakpoint color change | `min-width` at 480px / 768px / 1024px |
| 2 | Mobile-first responsive grid | 1 → 2 → 4 columns via `min-width` |
| 3 | Show/hide nav (hamburger vs full nav) | `min-width: 768px` |
| 4 | Orientation-based styling | `orientation: portrait` / `landscape` |
| 5 | Responsive typography scaling | Font-size across 4 breakpoints |
| 6 | Dark/light mode detection | `prefers-color-scheme` |
| 7 | Combined min+max width range | `min-width` **and** `max-width` |
| 8 | Print-only styling | `@media print` |

All queries live in `media-queries-demo/style.css`, grouped and commented
by example number.
