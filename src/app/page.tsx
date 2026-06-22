import Link from "next/link";

const featuredPillars = [
  {
    title: "Automotive discovery",
    description: "Present premium listings, dealer stories, and buyer-ready experiences in a modern marketplace format."
  },
  {
    title: "Real-estate exposure",
    description: "Surface property opportunities with polished cards, CTAs, and flexible content blocks."
  },
  {
    title: "Viral storytelling",
    description: "Blend product discovery with editorial storytelling and sponsor-ready promotional layouts."
  }
];

const ecosystemLinks = [
  {
    title: "Beacon Press Hub",
    href: "https://github.com/beaconnpress-hub/beacon-press-hub",
    description: "The content and publishing companion experience for the broader brand ecosystem."
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_35%),linear-gradient(135deg,_#020617,_#111827_55%,_#0f172a)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 lg:px-10">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Ay&apos;Smart</p>
            <h1 className="text-xl font-black tracking-tight text-white">Viral-Hub</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <a href="https://github.com/beaconnpress-hub/beacon-press-hub" className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-medium transition hover:bg-cyan-400/20">
              Visit Beacon Press Hub
            </a>
            <a href="https://github.com/beaconnpress-hub/smart-assets" className="rounded-full border border-white/10 px-4 py-2 transition hover:bg-white/10">
              View this project
            </a>
          </nav>
        </header>

        <section className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-200">
              Ay&apos;Smart Viral-Hub
            </span>
            <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              A connected launchpad for modern assets, stories, and sponsor-ready experiences.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              This starter experience brings the Ay&apos;Smart brand into a clean digital hub for automotive and real-estate discovery while staying connected to the Beacon Press Hub ecosystem.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://github.com/beaconnpress-hub/beacon-press-hub" className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">
                Open Beacon Press Hub
              </a>
              <Link href="#ecosystem" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                Explore the ecosystem
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-950/30 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Current starter focus</p>
            <div className="mt-6 space-y-4">
              {featuredPillars.map((pillar) => (
                <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                  <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="ecosystem" className="pb-16">
          <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-8 shadow-xl shadow-cyan-950/20 backdrop-blur">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Connected ecosystem</p>
                <h3 className="mt-2 text-3xl font-black text-white">Built to work alongside Beacon Press Hub</h3>
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {ecosystemLinks.map((link) => (
                <a key={link.title} href={link.href} className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 transition hover:border-cyan-400/40 hover:bg-slate-900">
                  <h4 className="text-lg font-semibold text-white">{link.title}</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{link.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
