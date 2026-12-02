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
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6"/></svg>,
  },
  {
    title: "Chapters and branching",
    text: "Viewers jump to what they care about. Different paths for different buyers, one demo.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path d="M15.7285 3.88396C17.1629 2.44407 19.2609 2.41383 20.4224 3.57981C21.586 4.74798 21.5547 6.85922 20.1194 8.30009L17.6956 10.7333C17.4033 11.0268 17.4042 11.5017 17.6976 11.794C17.9911 12.0863 18.466 12.0854 18.7583 11.7919L21.1821 9.35869C23.0934 7.43998 23.3334 4.37665 21.4851 2.5212C19.6346 0.663551 16.5781 0.905664 14.6658 2.82536L9.81817 7.69182C7.90688 9.61053 7.66692 12.6739 9.51519 14.5293C9.80751 14.8228 10.2824 14.8237 10.5758 14.5314C10.8693 14.2391 10.8702 13.7642 10.5779 13.4707C9.41425 12.3026 9.44559 10.1913 10.8809 8.75042L15.7285 3.88396Z" fill="currentColor"/></svg>,
  },
  {
    title: "Blur anything private",
    text: "Mask emails, names and numbers in one click. Real product, zero leaked data.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path fillRule="evenodd" clipRule="evenodd" d="M21.7883 21.7883C22.0706 21.506 22.0706 21.0483 21.7883 20.7659L18.1224 17.1002C19.4884 15.5007 20.3133 13.425 20.3133 11.1566C20.3133 6.09956 16.2137 2 11.1566 2C6.09956 2 2 6.09956 2 11.1566C2 16.2137 6.09956 20.3133 11.1566 20.3133C13.4249 20.3133 15.5006 19.4885 17.1 18.1225L20.7659 21.7883C21.0483 22.0706 21.506 22.0706 21.7883 21.7883Z" fill="currentColor"/></svg>,
  },
  {
    title: "Embed anywhere",
    text: "One script tag or iframe. Works on any landing page, docs site or Notion page.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path d="M8.35179 20.2418C9.19288 21.311 10.5142 22 12 22C13.4858 22 14.8071 21.311 15.6482 20.2418C13.2264 20.57 10.7736 20.57 8.35179 20.2418Z" fill="currentColor"/><path d="M18.7491 9V9.7041C18.7491 10.5491 18.9903 11.3752 19.4422 12.0782L20.5496 13.8012C21.5612 15.3749 20.789 17.5139 19.0296 18.0116C14.4273 19.3134 9.57274 19.3134 4.97036 18.0116C3.21105 17.5139 2.43882 15.3749 3.45036 13.8012L4.5578 12.0782C5.00972 11.3752 5.25087 10.5491 5.25087 9.7041V9C5.25087 5.13401 8.27256 2 12 2C15.7274 2 18.7491 5.13401 18.7491 9Z" fill="currentColor"/></svg>,
  },
  {
    title: "Analytics and leads",
    text: "See who watched, where they dropped off, capture emails at the right moment.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path fillRule="evenodd" clipRule="evenodd" d="M0.25 12C0.25 5.51065 5.51065 0.25 12 0.25C18.4893 0.25 23.75 5.51065 23.75 12C23.75 18.4893 18.4893 23.75 12 23.75C5.51065 23.75 0.25 18.4893 0.25 12ZM12.75 6C12.75 5.58579 12.4142 5.25 12 5.25C11.5858 5.25 11.25 5.58579 11.25 6V12C11.25 12.2586 11.3832 12.4989 11.6025 12.636L15.6025 15.136C15.9538 15.3555 16.4165 15.2488 16.636 14.8975C16.8555 14.5462 16.7488 14.0835 16.3975 13.864L12.75 11.5843V6Z" fill="currentColor"/></svg>,
  },
  {
    title: "Self-hosted forever",
    text: "The full editor and player, MIT-licensed. Your data, your infra, zero cost.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path fillRule="evenodd" clipRule="evenodd" d="M2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C20.1506 6 18.8345 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C12.2237 5.22367 11.8158 4.81578 11 4L10.4497 3.44975C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C5.62595 2 5.25839 2.06935 3.64031 2.37464 2.37464 3.64031 2.06935 5.25839Z" fill="currentColor"/></svg>,
  },
];


export default function Home() {
  return (
    <main>
      <ScrollReveal />

      {/* ============ hero-grid ============ */}
      <section className="dh-grid">
        <div className="dh-grid-inner">
          <header className="dh-grid-nav">
            <a href="/" className="dh-grid-brand">
              <Logo />
              opendemo
            </a>
            <nav>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="https://github.com/nathancjohnson248-glitch/opendemo">GitHub</a>
            </nav>
            <span className="dh-grid-signin" style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <StarCount dark />
              <a className="dh-grid-button dh-grid-button--small" href="https://github.com/nathancjohnson248-glitch/opendemo">
                Self-host free <Arrow />
              </a>
            </span>
          </header>

          <div className="dh-grid-hero">
            <div>
              <span className="dh-grid-tag">Open-source alternative to Arcade, Supademo and Navattic</span>
              <h1>Your product, demoed like it deserves.</h1>
              <div className="dh-grid-actions">
                <StarCount light />
                <a className="dh-grid-button" href="https://app.opendemo.site/signin">
                  Get started <Arrow />
                </a>
              </div>
            </div>
            <p>
              Build click-through interactive demos with hotspots, chapters and
              branching. Embed them anywhere. Free and self-hosted forever, or
              let us run it for you.
            </p>
          </div>

          <div className="dh-grid-stage">
            <div className="dh-grid-window">
              <div className="dh-grid-screen">
                <div className="dh-grid-bar">
                  <span><i /><i /><i /></span>
                  <b>demo.yoursaas.com</b>
                </div>
                <DemoPlayer />
              </div>
            </div>
          </div>

          <figure className="dh-grid-quote">
            <figcaption>why open source</figcaption>
            <blockquote>
              “Arcade charges $40 a month for a screenshot player. opendemo is the
              same product, MIT-licensed, running on your own box in five minutes.”
            </blockquote>
            <p>The pitch, in one sentence.</p>
          </figure>
        </div>
      </section>

      {/* ============ feature-grid ============ */}
      <section className="dh-features" id="features">
        <div className="dh-features-head reveal">
          <h2>Everything a great demo needs</h2>
          <p>Six things the incumbents charge monthly for. Free here, forever.</p>
        </div>
        <div className="dh-features-grid">
          {features.map((feature) => (
            <article key={feature.title} className="reveal">
              <i>{feature.icon}</i>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ how it works ============ */}
      <section className="dh-how">
        <header className="dh-how-head reveal">
          <h2>Three steps to a live demo</h2>
        </header>
        <div className="dh-how-steps">
          <article className="reveal">
            <b>1</b>
            <h3>Record</h3>
            <p>Click through your product once. Every screen becomes a step, every click a hotspot.</p>
          </article>
          <article className="reveal">
            <b>2</b>
            <h3>Edit</h3>
            <p>Blur private data, fix typos live, reorder steps, add branching paths for different buyers.</p>
          </article>
          <article className="reveal">
            <b>3</b>
            <h3>Ship</h3>
            <p>One script tag on your landing page, a link in your docs, an iframe in Notion. Done.</p>
          </article>
        </div>
      </section>

      {/* ============ comparison ============ */}
      <section className="dh-compare">
        <header className="reveal">
          <h2>The honest math</h2>
          <p>What a screenshot player actually costs you.</p>
        </header>
        <div className="dh-compare-table reveal">
          <div className="dh-compare-row dh-compare-row--head">
            <span />
            <span>opendemo</span>
            <span>Arcade</span>
            <span>Supademo</span>
          </div>
          <div className="dh-compare-row"><span>Price, monthly</span><b>$0 / $12 cloud</b><span>$32+</span><span>$38+</span></div>
          <div className="dh-compare-row"><span>Source code</span><b>MIT, all of it</b><span>closed</span><span>closed</span></div>
          <div className="dh-compare-row"><span>Self-hostable</span><b>yes, forever</b><span>no</span><span>no</span></div>
          <div className="dh-compare-row"><span>Your viewer data</span><b>stays with you</b><span>their cloud</span><span>their cloud</span></div>
          <div className="dh-compare-row"><span>Guide export</span><b>markdown + HTML</b><span>paid add-on</span><span>paid tier</span></div>
        </div>
      </section>

      {/* ============ use cases ============ */}
      <section className="dh-uses">
        <header className="reveal">
          <h2>Where a demo does the talking</h2>
        </header>
        <div className="dh-uses-grid">
          <article className="reveal"><h3>Landing pages</h3><p>The product tour starts before signup, not after. Conversion does the rest.</p></article>
          <article className="reveal"><h3>Docs and changelogs</h3><p>Show the feature working instead of describing it in paragraphs nobody reads.</p></article>
          <article className="reveal"><h3>Sales outreach</h3><p>A branching demo per persona in the first email. Meetings book themselves.</p></article>
          <article className="reveal"><h3>Onboarding</h3><p>New users walk the real UI with hotspots instead of watching a video they skip.</p></article>
        </div>
      </section>

      {/* ============ faq ============ */}
      <section className="dh-faq">
        <header className="reveal">
          <h2>Questions people actually ask</h2>
        </header>
        <div className="dh-faq-list">
          <details className="reveal"><summary>Is the self-hosted version really the whole product?</summary><p>Yes. Editor, player, publishing, embeds, export. MIT licensed. Cloud adds hosting, analytics pipeline and lead capture infrastructure, nothing gated in the editor itself.</p></details>
          <details className="reveal"><summary>What does cloud actually add?</summary><p>Zero infra: no Docker, permanent links, viewer analytics with drop-off funnels, lead capture forms, custom domains and no branding. Pure convenience.</p></details>
          <details className="reveal"><summary>Can I cancel cloud and keep my demos?</summary><p>Yes. Export everything, self-host the same code, keep the same demo files. No ransom.</p></details>
          <details className="reveal"><summary>How is this different from a video?</summary><p>Viewers click the real UI at their own pace. Videos get skipped; interactive demos convert at multiples of video.</p></details>
          <details className="reveal"><summary>What if I find a bug?</summary><p>It is open source. Open an issue, or fix it and PR. Either way you are never waiting on a support queue.</p></details>
        </div>
      </section>

      {/* ============ pricing ============ */}
      <section className="dh-pricing" id="pricing">
        <header className="dh-pricing-head reveal">
          <h2>Free forever, or let us run it</h2>
          <p>The code is yours either way. Cloud is pure convenience.</p>
        </header>
        <div className="dh-pricing-plans">
          <article className="reveal">
            <div className="dh-pricing-art dh-pricing-art--dots" aria-hidden="true" />
            <div className="dh-pricing-body">
              <div className="dh-pricing-title">
                <h3>Self-hosted</h3>
                <p className="dh-pricing-price"><b>$0</b> forever</p>
              </div>
              <p>The whole product, on your infra.</p>
              <ul>
                <li>Full editor and player</li>
                <li>Unlimited demos, hotspots, chapters</li>
                <li>Publish and embed anywhere</li>
                <li>MIT license, your data stays yours</li>
              </ul>
              <a className="dh-pricing-cta" href="https://github.com/nathancjohnson248-glitch/opendemo">Clone the repo</a>
            </div>
          </article>
          <article className="reveal">
            <div className="dh-pricing-art dh-pricing-art--grid" aria-hidden="true" />
            <div className="dh-pricing-body">
              <div className="dh-pricing-title">
                <h3>Cloud</h3>
                <p className="dh-pricing-price"><b>$12</b> a month</p>
              </div>
              <p>Sign up, hit record, never touch Docker.</p>
              <ul>
                <li>Everything in self-hosted, zero infra</li>
                <li>Permanent links and one-line embeds</li>
                <li>Viewer analytics and drop-off funnels</li>
                <li>Lead capture forms inside demos</li>
                <li>Custom domains, no branding</li>
              </ul>
              <a className="dh-pricing-cta dh-pricing-primary" href="https://nathanbuilds.lemonsqueezy.com/checkout/buy/c213bfb9-f992-44f8-a31c-da0f3d2075c9">Start monthly</a>
              <a className="dh-pricing-lifetime" href="https://nathanbuilds.lemonsqueezy.com/checkout/buy/dc20c505-cd64-4713-b677-f0017aed0de6">or $79 once, lifetime launch deal</a>
            </div>
          </article>
        </div>
      </section>

      {/* ============ dither wave closer ============ */}
      <section className="dh-wave">
        <svg className="dh-wave-art" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="dhw-sea" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
              <stop className="dh-wave-deep" offset="0" /><stop className="dh-wave-mid" offset=".55" /><stop className="dh-wave-pale" offset="1" />
            </linearGradient>
            <pattern id="dhw-dots" width="7" height="7" patternUnits="userSpaceOnUse">
              <circle cx="3.5" cy="3.5" r="1.1" fill="#fff" />
            </pattern>
            <filter id="dhw-dither" x="-10%" y="-20%" width="120%" height="160%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
              <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.6 0.6 0.6 0 0" result="noiseA" />
              <feComposite in="SourceGraphic" in2="noiseA" operator="in" />
            </filter>
            <filter id="dhw-soft" x="-10%" y="-20%" width="120%" height="160%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <mask id="dhw-grid" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520"><rect width="1280" height="520" fill="url(#dhw-dots)" /></mask>
            <mask id="dhw-sea-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style={{ maskType: "alpha" }}><g mask="url(#dhw-grid)"><path filter="url(#dhw-dither)" fill="#fff" d="M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z" /></g></mask>
            <mask id="dhw-foam-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style={{ maskType: "alpha" }}><g mask="url(#dhw-grid)"><path filter="url(#dhw-dither)" fill="#fff" d="M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z" /></g></mask>
          </defs>
          <rect className="dh-wave-foam dh-wave-tide dh-wave-tide--slow" width="1280" height="520" mask="url(#dhw-foam-mask)" />
          <rect className="dh-wave-tide" width="1280" height="520" fill="url(#dhw-sea)" mask="url(#dhw-sea-mask)" />
          <path className="dh-wave-tide" filter="url(#dhw-soft)" fill="url(#dhw-sea)" d="M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z" />
        </svg>
        <div className="dh-wave-content">
          <h1 className="reveal">Stop renting a screenshot player.</h1>
          <p className="reveal">Star the repo, self-host today, watch the cloud launch unfold.</p>
          <div className="row reveal">
            <a className="dh-dbutton" href="https://github.com/nathancjohnson248-glitch/opendemo">
              Self-host free <Arrow />
            </a>
            <StarCount dark />
          </div>
        </div>
      </section>

      <footer className="dh-footer">
        <div className="wrap">
          <div className="fcol">
            <a href="/" className="fbrand">
              <Logo size={22} />
              opendemo
            </a>
            <p>The open-source interactive demo platform. Hotspots, chapters, branching, embeds. MIT licensed, self-hosted forever.</p>
            <div className="socials">
              <a href="https://x.com/nathanjhsn" target="_blank" rel="noopener noreferrer" aria-label="X">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://github.com/nathancjohnson248-glitch/opendemo" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0c4.42 0 8 3.58 8 8a8 8 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82a7.42 7.42 0 0 0-4 0c-1.53-1.04-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.27-.82 2.15 0 3.07 1.87 3.75 3.65 3.95-.36.31-.68.92-.68 1.85-.01 1.34-.01 2.42-.01 2.75 0 .21-.15.46-.55.38A8 8 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>
              </a>
            </div>
          </div>
          <div className="flinks">
            <div>
              <b>Product</b>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#pricing">Cloud waitlist</a>
            </div>
            <div>
              <b>Open source</b>
              <a href="https://github.com/nathancjohnson248-glitch/opendemo">GitHub repo</a>
              <a href="https://github.com/nathancjohnson248-glitch/opendemo/blob/main/LICENSE">MIT license</a>
              <a href="https://github.com/nathancjohnson248-glitch/opendemo/stargazers">Star the project</a>
            </div>
          </div>
        </div>
        <div className="wrap base">
          <span>opendemo is open source, MIT licensed</span>
          <span>Self-hosted forever. Cloud soon.</span>
        </div>
        <div className="dh-footer-word" aria-hidden>
          <span>opendemo</span>
        </div>
      </footer>
    </main>
  );
}
