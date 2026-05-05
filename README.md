# Cubs Activity Template

A Vite + React + Tailwind template for building Cubs Scout activity web apps, deployable to Cloudflare Pages.

## Use this template

Click **Use this template** on GitHub to create a new repository, then:

```bash
npm install
npm run dev
```

Edit `src/config.js` to set the activity name, layout, and troop details.
Edit `src/data/activity.js` to populate the content.

See `CLAUDE.md` for full instructions — including how to use Claude to generate content from a meeting plan.

## Layouts

| Layout | Description |
|---|---|
| `bases` | Rotation station cards with optional video, steps, and tips |
| `session` | Full meeting timeline with timed slots |
| `cards` | Simple card grid for games, rules, and instructions |

## Deploy to Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22`
