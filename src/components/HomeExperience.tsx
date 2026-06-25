'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AssetCard } from '@/components/AssetCard';
import { ContentCard } from '@/components/ContentCard';
import type { AssetListing, ContentStory } from '@/lib/data-store';

const filters = ['All', 'Automotive', 'Real Estate', 'Featured'] as const;

export function HomeExperience({ initialAssets, initialStories }: { initialAssets: AssetListing[]; initialStories: ContentStory[] }) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem('aysmart-favorites');
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('aysmart-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const filteredAssets = useMemo(() => {
    const query = search.trim().toLowerCase();

    return initialAssets.filter((asset) => {
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'Featured' && asset.featured) ||
        asset.category === activeFilter;

      if (!matchesFilter) return false;
      if (!query) return true;

      const haystack = [asset.title, asset.summary, asset.location, asset.category, asset.type, ...asset.tags].join(' ').toLowerCase();
      return haystack.includes(query);
    });
  }, [activeFilter, initialAssets, search]);

  const toggleFavorite = (assetId: string) => {
    setFavorites((current) => (current.includes(assetId) ? current.filter((id) => id !== assetId) : [...current, assetId]));
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_35%),linear-gradient(135deg,_#020617,_#111827_55%,_#0f172a)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 lg:px-10">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Ay'Smart</p>
            <h1 className="text-xl font-black tracking-tight text-white">Viral-Hub</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <a href="https://github.com/beaconnpress-hub/beacon-press-hub" className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-medium transition hover:bg-cyan-400/20">
              Visit Beacon Press Hub
            </a>
            <Link href="/admin" className="rounded-full border border-white/10 px-4 py-2 transition hover:bg-white/10">
              Admin
            </Link>
          </nav>
        </header>

        <section className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-200">
              Ay'Smart Viral-Hub
            </span>
            <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Discover premium assets and the stories behind them in a single, searchable hub.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              This MVP brings automotive and real-estate listings together with editorial storytelling, making it easy to explore a high-intent marketplace and the narrative around it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://github.com/beaconnpress-hub/beacon-press-hub" className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">
                Open Beacon Press Hub
              </a>
              <Link href="#discover" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                Explore the MVP
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-950/30 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">MVP highlights</p>
            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                <h3 className="text-lg font-semibold text-white">Live search</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">Search across titles, locations, categories, and tags in real time.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                <h3 className="text-lg font-semibold text-white">Asset cards</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">High-intent cards for automotive and real-estate opportunities with clear CTAs.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                <h3 className="text-lg font-semibold text-white">Content flows</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">Editorial stories and market briefs link into deeper detail pages.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="discover" className="pb-10">
          <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-6 shadow-xl shadow-cyan-950/20 backdrop-blur">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Search & discover</p>
                <h3 className="mt-2 text-3xl font-black text-white">Browse curated assets</h3>
                <p className="mt-2 text-sm text-cyan-50/70">Saved items: {favorites.length}</p>
              </div>
              <div className="w-full max-w-xl rounded-full border border-white/10 bg-slate-950/70 px-4 py-3 backdrop-blur">
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by city, asset, or keyword"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeFilter === filter
                      ? 'bg-white text-slate-950'
                      : 'border border-white/10 bg-slate-950/60 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredAssets.map((asset) => (
                <AssetCard key={asset.id} asset={asset} isFavorite={favorites.includes(asset.id)} onToggleFavorite={toggleFavorite} />
              ))}
            </div>

            {filteredAssets.length === 0 && (
              <div className="mt-8 rounded-2xl border border-dashed border-white/20 bg-slate-950/60 p-8 text-center text-slate-400">
                No matching listings yet. Try a broader keyword like "villa", "luxury", or "Abuja".
              </div>
            )}
          </div>
        </section>

        <section className="pb-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Content flows</p>
              <h3 className="mt-2 text-3xl font-black text-white">Stories that support the marketplace</h3>
            </div>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {initialStories.map((story) => (
              <ContentCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section className="pb-16">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-xl shadow-cyan-950/20 backdrop-blur">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Connected ecosystem</p>
                <h3 className="mt-2 text-3xl font-black text-white">Built to work hand-in-hand with Beacon Press Hub</h3>
              </div>
              <a href="https://github.com/beaconnpress-hub/beacon-press-hub" className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 font-semibold text-cyan-200 transition hover:bg-cyan-400/20">
                Explore the companion site
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
