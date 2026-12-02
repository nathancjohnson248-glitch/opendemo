<div align="center">
  <img src="public/brand/logo-128.png" width="64" height="64" alt="opendemo logo" />
  <h1>opendemo</h1>
  <p><b>The open-source interactive demo platform.</b></p>
  <p>Click-through product demos with hotspots, chapters and branching — self-hosted, MIT-licensed, free forever.</p>
  <p>
    <a href="https://opendemo.site">Website</a> ·
    <a href="https://app.opendemo.site">Cloud</a> ·
    <a href="#quickstart">Quickstart</a> ·
    <a href="#features">Features</a> ·
    <a href="#contributing">Contributing</a>
  </p>
</div>

---

## Why opendemo exists

Arcade, Supademo and Navattic charge $40+/month for what is, at its core, a screenshot player with click targets. The format is simple. The lock-in is not.

opendemo is the same product, built in the open:

- **The editor and player are MIT-licensed.** Run them on your own box, forever, for free.
- **Your data stays yours.** No viewer analytics flowing to a third party you don't control.
- **The cloud version exists for convenience, not permission.** We host it so you don't have to think about Docker, not because the software is held hostage.

## Features

### Capture and edit
- **Hotspots that guide** — pulsing, click-to-advance hotspots walk viewers through the product step by step
- **Chapters and branching** — viewers jump to what they care about; different paths for different buyers in one demo
- **Blur anything private** — mask emails, names and numbers in one click, before anyone ever sees the demo
- **Live text editing** — fix a typo or a price in the captured UI without re-recording

### Share and measure
- **Embed anywhere** — one script tag or iframe; works on any landing page, docs site or Notion page
- **Viewer analytics** — see who watched, where they dropped off, which chapter they skipped
- **Lead capture** — collect emails at the exact moment of peak interest, inside the demo
- **Export to guides** — every demo doubles as a step-by-step help article (Markdown or HTML)

### Run it your way
- **Self-hosted forever** — the full editor and player, MIT-licensed, zero cost
- **opendemo cloud** — sign up, hit record, never touch Docker ($12/mo or lifetime launch deal)

## Quickstart

```bash
git clone https://github.com/nathancjohnson248-glitch/opendemo.git
cd opendemo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the landing page doubles as a working demo of the player engine.

### Project structure

```
src/
  app/                  # Next.js app router pages (landing, signin)
  components/
    marketing/          # landing page components incl. live demo player
    ui/                 # design system primitives (rim/dither buttons, side nav)
  lib/
    demo-types.ts       # the core demo data model (steps, hotspots, blurs, branching)
    player.tsx          # the player engine — renders frames, hotspots, branching
    export-guide.ts     # markdown / HTML guide export
    receipt-email.ts    # transactional email templates
public/
  brand/                # logo assets in every size you need
```

### The demo format

Demos are plain JSON — inspectable, diffable, version-controllable:

```json
{
  "id": "demo_x7a2",
  "title": "Onboarding walkthrough",
  "steps": [
    {
      "id": "step_1",
      "title": "Your revenue, live",
      "image": "/frames/01.png",
      "hotspots": [{ "x": 44, "y": 34, "label": "Revenue updates in real time" }],
      "blurs": [{ "x": 10, "y": 8, "w": 22, "h": 4, "auto": true }]
    }
  ]
}
```

Branching is a `choices` array on any step; analytics events fire on every advance.

## Roadmap

- [x] Core demo data model and player engine
- [x] Interactive landing page demo (the player, live)
- [x] Guide export (Markdown / HTML)
- [ ] Browser capture extension
- [ ] Editor UI: reorder steps, move hotspots, paint blurs
- [ ] AI auto-blur for PII (emails, names, card numbers detected in frames)
- [ ] OTP accounts and cloud workspaces
- [ ] Viewer analytics pipeline and drop-off funnels
- [ ] Lead capture forms inside demos
- [ ] AI voiceover and translation

## Tech stack

- **Next.js** (app router) + TypeScript
- **Design system**: hand-built components ported from [designs.here](https://designs.here) — rim buttons, dither wave, sliding side-nav
- **Payments**: Lemon Squeezy with license keys
- **Email**: Resend transactional templates
- **Hosting**: self-host anywhere Node runs; cloud on Railway

## Contributing

Issues and PRs are open. The most valuable contributions right now:

1. **The capture extension** — DOM snapshot + click recording
2. **Editor UI** — the step timeline and hotspot placement
3. **Embed runtime** — the vanilla-JS player bundle for iframes

Keep the design language consistent: components come from the dh-kit style, no em dashes in copy, no dead markup.

## License

MIT — see [LICENSE](LICENSE). Use it, fork it, sell demos built with it. The cloud is how we pay for the project.

---

<div align="center">
  <sub>If opendemo saves you a monthly bill, a star helps other people find it.</sub>
</div>
