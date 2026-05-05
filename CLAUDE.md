# Cubs Activity App — Claude Instructions

This is a template for building Cubs Scout activity web apps for deployment on Cloudflare Pages.
When given a meeting plan, activity brief, or PDF, use these instructions to populate the app correctly.

---

## Branding Rules

Always apply these exactly — do not invent alternatives.

| Token | Value | Usage |
|---|---|---|
| Cubs Green | `#00a650` | Header background, numbered circles, priority badges, play buttons |
| Cubs Purple | `#7b2d8b` | Section headings inside cards (`text-[#7b2d8b]`), leader badges in session layout |
| Logo | `public/cubs-logo-green.png` | Header only, on a white rounded pill (`bg-white rounded-xl px-3 py-1.5`) |
| Font | System sans-serif via Tailwind defaults | No custom font import needed |
| Card background | `bg-white` with `border border-gray-100 shadow-sm rounded-2xl` | All cards |
| Page background | `bg-gray-50` | Body / main |
| Tip boxes | `bg-amber-50 border border-amber-200 rounded-lg` with 💡 emoji | All layouts |

The section name (`Cubs`, `Beavers`, `Scouts`) comes from `config.section` — never hardcode it.
The troop name (`The Stanleys`) comes from `config.troop` — never hardcode it.

---

## Step 1 — Edit `src/config.js`

```js
export const config = {
  troop: 'The Stanleys',           // Always 'The Stanleys' unless told otherwise
  section: 'Cubs',                  // Cubs | Beavers | Scouts | Explorers
  activityName: 'Pioneer Badge',    // Shown in header h1 — short, title-case
  activitySubtitle: 'Base 1 — Knots', // Shown below h1 — badge name, base, or session desc
  duration: '20 minutes',           // Shown top-right in header. Omit if not applicable
  layout: 'bases',                  // 'bases' | 'session' | 'cards' — see below
}
```

---

## Step 2 — Choose a layout

| Layout | When to use |
|---|---|
| `bases` | Activity is split into rotation stations (bases), each worth a badge objective. Each base has steps and optionally a tutorial video. |
| `session` | The whole meeting is being documented as a running order with timed slots. May contain sub-activities within slots. |
| `cards` | Simple list of activities, games, or instructions. No video needed. Resources and bullet-point details. |

If the source material contains both a full running order AND base details, use `session` for the running order and create a separate `bases` app for the base detail, or embed the base data as `subItems` within the relevant session slot.

---

## Step 3 — Populate `src/data/activity.js`

### Bases layout

Export `bases` — an array of station objects. Each field:

```js
{
  id: 'base-1',           // kebab-case unique string
  name: 'Reef Knot',      // Displayed as the card heading
  youtubeId: 'abc123',    // YouTube video ID (the part after ?v=). Set null if no video.
  ease: 'Easy',           // 'Easy' | 'Medium' | 'Hard'
  priority: 'ALL CUBS',   // Key from priorityConfig, or null. Add new keys to priorityConfig if needed.
  use: '...',             // 1–3 sentences. Why Cubs use this skill. Real-world context.
  steps: ['...'],         // Ordered list. Imperative tense. Short — one action per step.
  tip: '...',             // One sentence. Memory trick, safety note, or fun fact.
}
```

**YouTube videos:** Search YouTube for the knot/skill name + "animated knots" or "how to tie". Prefer the Animated Knots by Grog channel (`@AnimatedKnotsbyGrog`) for knot content. For other skills, prefer official Scouts/Cubs channels or clearly educational content. Only use the video ID, never the full URL.

**Priority badges:** The default keys are `'ALL CUBS'` and `'SIXERS'`. If the activity has different groupings (e.g. `'LEADERS ONLY'`, `'ADVANCED'`), add a new entry to `priorityConfig`:
```js
export const priorityConfig = {
  'ALL CUBS':   { color: 'bg-[#00a650] text-white', icon: '★'  },
  'SIXERS':     { color: 'bg-[#7b2d8b] text-white', icon: '★★' },
  'YOUR LABEL': { color: 'bg-blue-600 text-white',  icon: '●'  }, // example
}
```

---

### Session layout

Export `session` — a single object with `intro`, `badges`, and `items`.

```js
export const session = {
  intro: 'Tonight Cubs will earn their...',  // Optional. One sentence banner.
  badges: [
    {
      name: 'Pioneer',
      objectives: ['Make a rope', 'Three knots', 'Lashing'],
    },
  ],
  items: [
    {
      id: 'slot-1',           // kebab-case unique string
      time: '18:30',          // 24-hour HH:MM
      title: 'Welcome',       // Short title for the timeline
      description: '...',     // What happens. 1–3 sentences.
      leader: 'Akela',        // Leader name or role responsible
      durationMins: 10,       // Integer minutes
      subItems: [             // Optional — for bases/activities within a slot
        { title: 'Base 1: Knots', description: '...' },
      ],
    },
  ],
}
```

---

### Cards layout

Export `cards` — an array of simple card objects.

```js
{
  id: 'card-1',
  title: 'Save the Sixer',       // Card heading
  description: '...',            // 1–3 sentences summarising the activity
  details: ['...'],              // Bullet points — rules, steps, or key info
  resources: ['Lengths of rope'],// Shown as pill tags. Empty array if none.
  tip: '...',                    // Optional. Leader tip or harder variation.
  badge: 'Team Game',            // Optional. Green pill in top-right of card header.
}
```

---

## Content writing guidelines

- **Tone:** Clear, encouraging, aimed at adults running the activity (not the Cubs themselves)
- **Steps:** Imperative, short. "Cross the rope over" not "You should cross the rope over"
- **Use/description:** Give real-world context. Why does this knot/skill matter outside Scouts?
- **Tips:** One sentence maximum. Memory tricks beat generic encouragement.
- **Do not** add comments explaining what you changed — the diff speaks for itself
- **Do not** add fields not in the data schema above — extend the schema in `activity.js` if genuinely needed, and update this file

---

## Adding a new layout

1. Create `src/components/layouts/YourLayout.jsx` — import from `../../data/activity`
2. Add your data export to `src/data/activity.js` with TODO placeholders
3. Register it in `src/App.jsx`: `const layouts = { ..., yourkey: YourLayout }`
4. Document the data format in this file under Step 3

---

## Deployment (Cloudflare Pages)

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `22` (set via `NODE_VERSION` env var or `.nvmrc`) |

The `public/_redirects` file handles SPA routing. No extra configuration needed.
PWA service worker is generated automatically on build.
