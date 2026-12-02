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

### Capture
- **Click-through recording** — click your product once; every screen becomes a step, every click a hotspot
- **DOM snapshots, not screenshots** — real HTML captures that stay sharp at any zoom and support live text editing
- **Automatic dead-click cleanup** — misclicks and typos during recording are detected and removed
- **Mobile and desktop viewports** — capture both, serve the right one per device

### Edit
- **Live text editing** — fix a typo or a price inside the captured UI without re-recording
- **Blur anything private** — mask emails, names and numbers in one click before anyone sees the demo
- **AI auto-blur** — PII (emails, card numbers, names) detected in frames and pre-masked for review
- **Step reordering** — drag the timeline, no re-recording
- **Branching paths** — one demo, different routes per buyer persona
- **Chapters** — long demos get a jump menu; viewers land on what they care about

### Share
- **Embed anywhere** — one script tag or iframe; landing pages, docs, Notion, anywhere HTML lives
- **Permanent links** — demos stay live at stable URLs forever
- **Custom domains** — serve demos from demo.yourbrand.com
- **Guide export** — every demo doubles as a step-by-step help article in Markdown or HTML
- **Open-graph previews** — links unfurl with the demo's first frame

### Measure
- **Viewer analytics** — who watched, how far, where they dropped
- **Drop-off funnels** — per-step conversion across the whole demo
- **Lead capture** — email forms inside demos at the exact moment of peak interest
- **Chapter skip tracking** — learn which parts of your story nobody reads

### Platform
- **MIT licensed, self-hosted forever** — the full editor and player, zero cost, your infra
- **Version control friendly** — demos are plain JSON; diffable, reviewable, scriptable
- **No vendor lock-in** — export everything, cancel cloud, keep the same files
- **Cloud option** — same code, hosted: zero Docker, analytics pipeline, custom domains, no branding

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
