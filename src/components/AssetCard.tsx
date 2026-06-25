import Link from 'next/link';
import type { AssetListing } from '@/lib/data-store';

export function AssetCard({
  asset,
  isFavorite,
  onToggleFavorite,
}: {
  asset: AssetListing;
  isFavorite: boolean;
  onToggleFavorite: (assetId: string) => void;
}) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 shadow-lg shadow-slate-950/20">
      <img src={asset.image} alt={asset.title} className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-200">
            {asset.category}
          </span>
          {asset.featured && (
            <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
              Featured
            </span>
          )}
        </div>
        <h4 className="mt-4 text-xl font-semibold text-white">{asset.title}</h4>
        <p className="mt-2 text-sm leading-7 text-slate-400">{asset.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {asset.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between text-sm text-slate-300">
          <span>{asset.location}</span>
          <span className="font-semibold text-white">{asset.price}</span>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <Link href={`/assets/${asset.slug}`} className="inline-flex items-center font-semibold text-cyan-300 transition hover:text-cyan-200">
            View listing →
          </Link>
          <button
            onClick={() => onToggleFavorite(asset.id)}
            className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
              isFavorite ? 'bg-fuchsia-400/20 text-fuchsia-200' : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {isFavorite ? '★ Saved' : '☆ Save'}
          </button>
        </div>
      </div>
    </article>
  );
}
