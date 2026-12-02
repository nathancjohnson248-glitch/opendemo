import { StarCount } from "@/components/marketing/star-count";
import { ScrollReveal } from "@/components/marketing/scroll-reveal";
import { Logo } from "@/components/marketing/logo";
import { DemoPlayer } from "@/components/marketing/demo-player";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const features = [
  {
    title: "Hotspots that guide",
    text: "Pulsing, click-to-advance hotspots walk viewers through the product step by step.",
  },
  {
    title: "Chapters and branching",
    text: "Viewers jump to what they care about. Different paths for different buyers, one demo.",
  },
  {
    title: "Blur anything private",
    text: "Mask emails, names and numbers in one click. Real product, zero leaked data.",
  },
  {
    title: "Embed anywhere",
    text: "One script tag or iframe. Works on any landing page, docs site or Notion page.",
  },
  {
    title: "Analytics and leads",
    text: "See who watched, where they dropped off, capture emails at the right moment.",
  },
  {
    title: "Self-hosted forever",
    text: "The full editor and player, MIT-licensed. Your data, your infra, zero cost.",
  },
];

export default function Home() {
  return (
    <main>
      <ScrollReveal />

      <section className="od-hero">
        <header className="od-nav">
          <a href="/" className="od-brand">
            <Logo />
            opendemo
          </a>
          <nav>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="https://github.com/nathancjohnson248-glitch/opendemo">GitHub</a>
          </nav>
          <a className="od-nav-cta" href="https://app.opendemo.site/signin">Get started</a>
        </header>

        <div className="od-hero-inner">
          <span className="od-tag"><i />Open-source alternative to Arcade, Supademo and Navattic</span>
          <h1>Your product, demoed like it deserves.</h1>
          <p className="od-sub">
            Build click-through interactive demos with hotspots, chapters and
            branching. Embed them anywhere. Free and self-hosted forever, or let
            us run it for you.
          </p>
          <div className="od-actions">
            <StarCount light />
            <a className="od-btn" href="https://app.opendemo.site/signin">Get started <Arrow /></a>
          </div>
        </div>

        <div className="od-window reveal">
          <div className="od-window-bar">
            <span className="od-dots"><i /><i /><i /></span>
            <b>demo.yoursaas.com</b>
          </div>
          <video className="od-window-video" src="/brand/product-loop.mp4" poster="/brand/product-poster.jpg" autoPlay muted loop playsInline />
        </div>
      </section>

      <section className="od-section">
        <header className="od-head reveal">
          <h2>Now click it yourself</h2>
          <p>This is a real capture of supademo.com, replayed by the opendemo player. Same engine your viewers get.</p>
        </header>
        <div className="od-window od-window--wide reveal">
          <div className="od-window-bar">
            <span className="od-dots"><i /><i /><i /></span>
            <b>supademo.com, captured live</b>
          </div>
          <DemoPlayer />
        </div>
      </section>

      <section className="od-section" id="features">
        <header className="od-head reveal">
          <h2>Everything a great demo needs</h2>
          <p>Six things the incumbents charge monthly for. Free here, forever.</p>
        </header>
        <div className="od-cards">
          {features.map((f) => (
            <article key={f.title} className="reveal">
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="od-section">
        <header className="od-head reveal">
          <h2>Three steps to a live demo</h2>
        </header>
        <div className="od-steps">
          <article className="reveal"><b>1</b><h3>Record</h3><p>Click through your product once. Every screen becomes a step, every click a hotspot.</p></article>
          <article className="reveal"><b>2</b><h3>Edit</h3><p>Blur private data, fix typos live, reorder steps, add branching paths for different buyers.</p></article>
          <article className="reveal"><b>3</b><h3>Ship</h3><p>One script tag on your landing page, a link in your docs, an iframe in Notion. Done.</p></article>
        </div>
      </section>

      <section className="od-section">
        <header className="od-head reveal">
          <h2>The honest math</h2>
          <p>What a screenshot player actually costs you.</p>
        </header>
        <div className="od-table reveal">
          <div className="od-row od-row--head"><span /><span>opendemo</span><span>Arcade</span><span>Supademo</span></div>
          <div className="od-row"><span>Price, monthly</span><b>$0 / $12 cloud</b><span>$32+</span><span>$38+</span></div>
          <div className="od-row"><span>Source code</span><b>MIT, all of it</b><span>closed</span><span>closed</span></div>
          <div className="od-row"><span>Self-hostable</span><b>yes, forever</b><span>no</span><span>no</span></div>
          <div className="od-row"><span>Your viewer data</span><b>stays with you</b><span>their cloud</span><span>their cloud</span></div>
          <div className="od-row"><span>Guide export</span><b>markdown + HTML</b><span>paid add-on</span><span>paid tier</span></div>
        </div>
      </section>

      <section className="od-section">
        <header className="od-head reveal">
          <h2>Where a demo does the talking</h2>
        </header>
        <div className="od-cards od-cards--2">
          <article className="reveal"><h3>Landing pages</h3><p>The product tour starts before signup, not after. Conversion does the rest.</p></article>
          <article className="reveal"><h3>Docs and changelogs</h3><p>Show the feature working instead of describing it in paragraphs nobody reads.</p></article>
          <article className="reveal"><h3>Sales outreach</h3><p>A branching demo per persona in the first email. Meetings book themselves.</p></article>
          <article className="reveal"><h3>Onboarding</h3><p>New users walk the real UI with hotspots instead of watching a video they skip.</p></article>
        </div>
      </section>

      <section className="od-section od-oss">
        <div className="od-oss-inner reveal">
          <header className="od-head">
            <h2>Open source, the honest kind</h2>
            <p>Not open-core with the good parts locked away. The editor, the player, publishing, export: all of it, MIT licensed, in one repo you can read end to end.</p>
          </header>
          <div className="od-oss-grid">
            <article><h3>Read the code</h3><p>Every step of capture, playback and export is plain TypeScript you can audit. No black boxes holding your demo data.</p></article>
            <article><h3>Own the format</h3><p>Demos are version-control-friendly JSON. Diff them in PRs, generate them from scripts, never lose them to a sunset.</p></article>
            <article><h3>Fix it yourself</h3><p>Something broken? Open an issue or send the PR. You are never in a support queue behind enterprise contracts.</p></article>
            <article><h3>Leave anytime</h3><p>Cloud export is one click. Your demos self-host identically. Convenience is the product, not lock-in.</p></article>
          </div>
          <a className="od-oss-link" href="https://github.com/nathancjohnson248-glitch/opendemo">Browse the repository <Arrow /></a>
        </div>
      </section>

      <section className="od-section od-roadmap">
        <header className="od-head reveal">
          <h2>Where this is going</h2>
          <p>Built in public. The roadmap is the repo.</p>
        </header>
        <div className="od-road-list">
          <div className="od-road-row reveal"><b>Now</b><div><h3>Player and capture format</h3><p>Interactive player with hotspots, branching, blur regions. JSON demo format. Markdown and HTML guide export.</p></div><span className="od-road-tag od-road-tag--live">shipped</span></div>
          <div className="od-road-row reveal"><b>Next</b><div><h3>The editor</h3><p>Browser capture, step reordering, live text editing, AI-assisted PII blur review. Where cloud accounts land first.</p></div><span className="od-road-tag">building</span></div>
          <div className="od-road-row reveal"><b>Then</b><div><h3>Measure and convert</h3><p>Viewer analytics, drop-off funnels, lead capture forms inside demos, custom domains.</p></div><span className="od-road-tag">planned</span></div>
          <div className="od-road-row reveal"><b>Later</b><div><h3>The ecosystem</h3><p>Chrome extension for one-click capture, embed SDK, community demo gallery, integrations.</p></div><span className="od-road-tag">planned</span></div>
        </div>
      </section>

      <section className="od-section" id="pricing">
        <header className="od-head reveal">
          <h2>Free forever, or let us run it</h2>
          <p>The code is yours either way. Cloud is pure convenience.</p>
        </header>
        <div className="od-plans">
          <article className="reveal">
            <h3>Self-hosted</h3>
            <p className="od-price"><b>$0</b> forever</p>
            <p className="od-plan-sub">The whole product, on your infra.</p>
            <ul>
              <li>Full editor and player</li>
              <li>Unlimited demos, hotspots, chapters</li>
              <li>Publish and embed anywhere</li>
              <li>MIT license, your data stays yours</li>
            </ul>
            <a className="od-plan-cta" href="https://github.com/nathancjohnson248-glitch/opendemo">Clone the repo</a>
          </article>
          <article className="reveal od-plan--primary">
            <h3>Cloud</h3>
            <p className="od-price"><b>$12</b> a month</p>
            <p className="od-plan-sub">Sign up, hit record, never touch Docker.</p>
            <ul>
              <li>Everything in self-hosted, zero infra</li>
              <li>Permanent links and one-line embeds</li>
              <li>Viewer analytics and drop-off funnels</li>
              <li>Lead capture forms inside demos</li>
              <li>Custom domains, no branding</li>
            </ul>
            <a className="od-plan-cta od-plan-cta--blue" href="https://nathanbuilds.lemonsqueezy.com/checkout/buy/c213bfb9-f992-44f8-a31c-da0f3d2075c9">Start monthly</a>
            <a className="od-lifetime" href="https://nathanbuilds.lemonsqueezy.com/checkout/buy/dc20c505-cd64-4713-b677-f0017aed0de6">or $79 once, lifetime launch deal</a>
          </article>
        </div>
      </section>

      <section className="od-section od-faq">
        <header className="od-head reveal">
          <h2>Questions people actually ask</h2>
        </header>
        <div className="od-faq-list">
          <details className="reveal"><summary>Is the self-hosted version really the whole product?</summary><p>Yes. Editor, player, publishing, embeds, export. MIT licensed. Cloud adds hosting, analytics pipeline and lead capture infrastructure, nothing gated in the editor itself.</p></details>
          <details className="reveal"><summary>What does cloud actually add?</summary><p>Zero infra: no Docker, permanent links, viewer analytics with drop-off funnels, lead capture forms, custom domains and no branding. Pure convenience.</p></details>
          <details className="reveal"><summary>Can I cancel cloud and keep my demos?</summary><p>Yes. Export everything, self-host the same code, keep the same demo files. No ransom.</p></details>
          <details className="reveal"><summary>How is this different from a video?</summary><p>Viewers click the real UI at their own pace. Videos get skipped; interactive demos convert.</p></details>
          <details className="reveal"><summary>What if I find a bug?</summary><p>It is open source. Open an issue, or fix it and PR. Either way you are never waiting on a support queue.</p></details>
        </div>
      </section>

      <section className="od-closer">
        <div className="od-closer-inner">
          <h2 className="reveal">Stop renting a screenshot player.</h2>
          <p className="reveal">Star the repo, self-host today, watch the cloud launch unfold.</p>
          <div className="od-actions reveal">
            <StarCount light />
            <a className="od-btn" href="https://github.com/nathancjohnson248-glitch/opendemo">Star the repo <Arrow /></a>
          </div>
        </div>
      </section>

      <footer className="od-footer">
        <div className="od-footer-inner">
          <div className="od-footer-col">
            <a href="/" className="od-brand"><Logo />opendemo</a>
            <p>The open-source interactive demo platform. MIT licensed.</p>
          </div>
          <div className="od-footer-col">
            <b>Product</b>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="https://app.opendemo.site/signin">Sign in</a>
          </div>
          <div className="od-footer-col">
            <b>Project</b>
            <a href="https://github.com/nathancjohnson248-glitch/opendemo">GitHub</a>
            <a href="https://x.com/nathanjhsn">X / Twitter</a>
          </div>
        </div>
        <div className="od-footer-word" aria-hidden>opendemo</div>
      </footer>
    </main>
  );
}
