import { StarCount } from "@/components/marketing/star-count";
import { ScrollReveal } from "@/components/marketing/scroll-reveal";
import { DemoMock } from "@/components/marketing/demo-mock";

const features = [
  {
    title: "Hotspots that guide",
    body: "Pulsing, click-to-advance hotspots walk visitors through your product like your best rep would.",
  },
  {
    title: "Chapters and branching",
    body: "Let viewers jump to what they care about. Different paths for different buyers, one demo.",
  },
  {
    title: "Blur anything private",
    body: "Mask emails, names and numbers in one click. Your real product, zero leaked data.",
  },
  {
    title: "Embed anywhere",
    body: "One script tag or iframe. Works on any landing page, docs site or Notion page.",
  },
  {
    title: "Analytics and leads",
    body: "See who watched, where they dropped off, and capture emails at the perfect moment.",
  },
  {
    title: "Self-hosted forever",
    body: "The full editor and player, MIT-licensed. Your data, your infra, zero cost, forever.",
  },
];

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <ScrollReveal />

      {/* nav */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-sm font-bold">
            od
          </div>
          <span className="text-lg font-semibold tracking-tight">opendemo</span>
        </div>
        <nav className="hidden items-center gap-7 text-sm text-white/60 md:flex">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#how" className="transition hover:text-white">How it works</a>
          <a href="#pricing" className="transition hover:text-white">Pricing</a>
        </nav>
        <StarCount />
      </header>

      {/* hero */}
      <section className="relative px-6 pb-24 pt-14 md:pt-20">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            The open-source alternative to Arcade, Supademo and Navattic
          </div>
          <h1 className="reveal text-balance text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Your product, demoed{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              like it deserves
            </span>
          </h1>
          <p className="reveal mx-auto mt-6 max-w-2xl text-pretty text-lg text-white/60 md:text-xl">
            Build click-through interactive demos with hotspots, chapters and branching.
            Embed them anywhere. Free and self-hosted forever — or zero-friction cloud.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/nathancjohnson248-glitch/opendemo"
              className="cta-primary rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:scale-[1.03]"
            >
              Self-host free →
            </a>
            <a
              href="#pricing"
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white/85 transition hover:border-white/40 hover:text-white"
            >
              Join cloud waitlist
            </a>
          </div>
          <div className="reveal mt-16">
            <DemoMock />
          </div>
        </div>
      </section>

      {/* how it works */}
      <section id="how" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="reveal text-center text-3xl font-bold tracking-tight md:text-4xl">
          Capture. Annotate. Ship.
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "Capture your flow", b: "Screenshot or record any flow in your product. Drop the frames straight into the editor." },
            { n: "02", t: "Add the story", b: "Place hotspots, write callouts, split into chapters, branch paths for different viewers." },
            { n: "03", t: "Publish and embed", b: "Get a permanent link and an embed snippet. Your demo lives on your landing page in minutes." },
          ].map((s) => (
            <div key={s.n} className="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <div className="font-mono text-sm text-indigo-400">{s.n}</div>
              <h3 className="mt-3 text-xl font-semibold">{s.t}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/55">{s.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="reveal text-center text-3xl font-bold tracking-tight md:text-4xl">
          Everything the paid tools charge $40/mo for
        </h2>
        <p className="reveal mx-auto mt-4 max-w-xl text-center text-white/55">
          Except the code is yours. MIT licensed, self-hostable, no strings.
        </p>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-indigo-400/30 hover:bg-white/[0.05]"
            >
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* pricing */}
      <section id="pricing" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="reveal text-center text-3xl font-bold tracking-tight md:text-4xl">
          Free forever, or let us run it
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-xl font-semibold">Self-hosted</h3>
            <div className="mt-2 text-4xl font-bold">$0</div>
            <ul className="mt-6 space-y-2.5 text-sm text-white/60">
              <li>✓ Full editor and player</li>
              <li>✓ Unlimited demos, hotspots, chapters</li>
              <li>✓ Publish and embed anywhere</li>
              <li>✓ MIT license, your data stays yours</li>
            </ul>
            <a
              href="https://github.com/nathancjohnson248-glitch/opendemo"
              className="mt-8 block rounded-full border border-white/25 py-3 text-center text-sm font-semibold transition hover:border-white/50"
            >
              Clone the repo
            </a>
          </div>
          <div className="reveal relative rounded-2xl border border-indigo-400/40 bg-gradient-to-b from-indigo-500/15 to-transparent p-8">
            <div className="absolute -top-3 left-6 rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold">
              launching soon
            </div>
            <h3 className="text-xl font-semibold">Cloud</h3>
            <div className="mt-2 text-4xl font-bold">$12<span className="text-lg text-white/50">/mo</span></div>
            <ul className="mt-6 space-y-2.5 text-sm text-white/60">
              <li>✓ Everything in self-hosted, zero infra</li>
              <li>✓ Permanent links and one-line embeds</li>
              <li>✓ Viewer analytics and drop-off funnels</li>
              <li>✓ Lead capture forms inside demos</li>
              <li>✓ Custom domains and removal of branding</li>
            </ul>
            <a
              href="https://github.com/nathancjohnson248-glitch/opendemo"
              className="cta-primary mt-8 block rounded-full bg-white py-3 text-center text-sm font-semibold text-black transition hover:scale-[1.02]"
            >
              Star to follow the launch
            </a>
          </div>
        </div>
      </section>

      {/* closing */}
      <section className="relative px-6 py-28 text-center">
        <div className="hero-glow" />
        <h2 className="reveal relative text-3xl font-bold tracking-tight md:text-5xl">
          Stop paying $40/mo for a screenshot player.
        </h2>
        <p className="reveal relative mx-auto mt-4 max-w-lg text-white/55">
          Star the repo, self-host today, and watch the cloud launch unfold.
        </p>
        <div className="reveal relative mt-8 flex justify-center">
          <StarCount />
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-white/40">
          <span>opendemo — open source, MIT licensed</span>
          <div className="flex gap-6">
            <a href="https://github.com/nathancjohnson248-glitch/opendemo" className="transition hover:text-white">GitHub</a>
            <a href="#pricing" className="transition hover:text-white">Cloud</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
