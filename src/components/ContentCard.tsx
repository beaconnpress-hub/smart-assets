import Link from 'next/link';
import type { ContentStory } from '@/lib/data-store';

export function ContentCard({ story }: { story: ContentStory }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/20">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
          {story.category}
        </span>
        <span className="text-sm text-slate-500">{story.readTime}</span>
      </div>
      <h4 className="mt-4 text-xl font-semibold text-white">{story.title}</h4>
      <p className="mt-3 text-sm leading-7 text-slate-400">{story.summary}</p>
      <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
        <span>By {story.author}</span>
        <Link href={`/content/${story.slug}`} className="font-semibold text-cyan-300 transition hover:text-cyan-200">
          Read story →
        </Link>
      </div>
    </article>
  );
}
