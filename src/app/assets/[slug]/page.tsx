import Link from 'next/link';
import { notFound } from 'next/navigation';
import { assetListings } from '@/lib/mockData';

export default async function AssetDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const asset = assetListings.find((item) => item.slug === slug);

  if (!asset) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_35%),linear-gradient(135deg,_#020617,_#111827_55%,_#0f172a)] text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
        <Link href="/" className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200">
          ← Back to home
        </Link>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-cyan-950/20">
          <img src={asset.image} alt={asset.title} className="h-72 w-full object-cover" />
          <div className="grid gap-8 p-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-200">
                  {asset.category}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                  {asset.type}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-black text-white">{asset.title}</h1>
              <p className="mt-4 text-lg leading-8 text-slate-300">{asset.summary}</p>
              <div className="mt-6 space-y-3 text-sm leading-7 text-slate-400">
                {asset.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Quick details</p>
              <div className="mt-6 space-y-4 text-sm text-slate-300">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span>Location</span>
                  <span className="font-semibold text-white">{asset.location}</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span>Price</span>
                  <span className="font-semibold text-white">{asset.price}</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span>Focus</span>
                  <span className="font-semibold text-white">{asset.cta}</span>
                </div>
              </div>
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-white">Highlights</h2>
                <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-400">
                  {asset.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2">
                      <span className="text-cyan-300">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="https://github.com/beaconnpress-hub/beacon-press-hub" className="mt-8 inline-flex rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">
                Connect with Beacon Press Hub
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
