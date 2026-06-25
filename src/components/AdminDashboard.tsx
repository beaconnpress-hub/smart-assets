'use client';

import { useEffect, useMemo, useState } from 'react';
import type { AssetListing, ContentStory } from '@/lib/data-store';

const defaultAssetForm = {
  title: '',
  summary: '',
  category: 'Automotive' as const,
  location: '',
  price: '',
  type: '',
  image: '',
  tags: '',
  featured: false,
  cta: '',
  body: '',
  highlights: '',
};

const defaultStoryForm = {
  title: '',
  summary: '',
  category: '',
  author: '',
  readTime: '',
  image: '',
  body: '',
  highlights: '',
};

export function AdminDashboard() {
  const [assets, setAssets] = useState<AssetListing[]>([]);
  const [stories, setStories] = useState<ContentStory[]>([]);
  const [assetForm, setAssetForm] = useState(defaultAssetForm);
  const [storyForm, setStoryForm] = useState(defaultStoryForm);
  const [editingAssetId, setEditingAssetId] = useState<string | null>(null);
  const [editingStoryId, setEditingStoryId] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  const loadData = useMemo(() => async () => {
    setLoading(true);
    const [assetsResponse, storiesResponse] = await Promise.all([fetch('/api/assets'), fetch('/api/content')]);
    const [assetData, storyData] = await Promise.all([assetsResponse.json(), storiesResponse.json()]);
    setAssets(assetData as AssetListing[]);
    setStories(storyData as ContentStory[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const resetAssetForm = () => {
    setAssetForm(defaultAssetForm);
    setEditingAssetId(null);
  };

  const resetStoryForm = () => {
    setStoryForm(defaultStoryForm);
    setEditingStoryId(null);
  };

  const handleAssetSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = {
      ...assetForm,
      tags: assetForm.tags.split(',').map((item) => item.trim()).filter(Boolean),
      body: assetForm.body.split('\n').map((item) => item.trim()).filter(Boolean),
      highlights: assetForm.highlights.split('\n').map((item) => item.trim()).filter(Boolean),
    };

    const response = await fetch(editingAssetId ? `/api/assets/${editingAssetId}` : '/api/assets', {
      method: editingAssetId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setStatus('Asset saved.');
      resetAssetForm();
      void loadData();
    } else {
      setStatus('Could not save asset.');
    }
  };

  const handleStorySubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = {
      ...storyForm,
      body: storyForm.body.split('\n').map((item) => item.trim()).filter(Boolean),
      highlights: storyForm.highlights.split('\n').map((item) => item.trim()).filter(Boolean),
    };

    const response = await fetch(editingStoryId ? `/api/content/${editingStoryId}` : '/api/content', {
      method: editingStoryId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setStatus('Story saved.');
      resetStoryForm();
      void loadData();
    } else {
      setStatus('Could not save story.');
    }
  };

  const handleAssetEdit = (asset: AssetListing) => {
    setAssetForm({
      title: asset.title,
      summary: asset.summary,
      category: asset.category,
      location: asset.location,
      price: asset.price,
      type: asset.type,
      image: asset.image,
      tags: asset.tags.join(', '),
      featured: asset.featured,
      cta: asset.cta,
      body: asset.body.join('\n'),
      highlights: asset.highlights.join('\n'),
    });
    setEditingAssetId(asset.id);
  };

  const handleStoryEdit = (story: ContentStory) => {
    setStoryForm({
      title: story.title,
      summary: story.summary,
      category: story.category,
      author: story.author,
      readTime: story.readTime,
      image: story.image,
      body: story.body.join('\n'),
      highlights: story.highlights.join('\n'),
    });
    setEditingStoryId(story.id);
  };

  const handleAssetDelete = async (id: string) => {
    const response = await fetch(`/api/assets/${id}`, { method: 'DELETE' });
    if (response.ok) {
      void loadData();
      setStatus('Asset deleted.');
    }
  };

  const handleStoryDelete = async (id: string) => {
    const response = await fetch(`/api/content/${id}`, { method: 'DELETE' });
    if (response.ok) {
      void loadData();
      setStatus('Story deleted.');
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_35%),linear-gradient(135deg,_#020617,_#111827_55%,_#0f172a)] p-6 text-slate-100">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-950/20">
          <h1 className="text-3xl font-black text-white">Ay'Smart Viral-Hub Admin</h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">Manage listings, stories, and lead capture experiences from one place.</p>
          {status ? <p className="mt-4 text-sm text-cyan-200">{status}</p> : null}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">{editingAssetId ? 'Edit asset' : 'Create asset'}</h2>
            <form onSubmit={handleAssetSubmit} className="mt-6 space-y-3 text-sm">
              <input required value={assetForm.title} onChange={(event) => setAssetForm({ ...assetForm, title: event.target.value })} placeholder="Title" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <textarea required value={assetForm.summary} onChange={(event) => setAssetForm({ ...assetForm, summary: event.target.value })} placeholder="Summary" rows={3} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <select value={assetForm.category} onChange={(event) => setAssetForm({ ...assetForm, category: event.target.value as 'Automotive' | 'Real Estate' })} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none">
                <option value="Automotive">Automotive</option>
                <option value="Real Estate">Real Estate</option>
              </select>
              <input required value={assetForm.location} onChange={(event) => setAssetForm({ ...assetForm, location: event.target.value })} placeholder="Location" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <input required value={assetForm.price} onChange={(event) => setAssetForm({ ...assetForm, price: event.target.value })} placeholder="Price" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <input required value={assetForm.type} onChange={(event) => setAssetForm({ ...assetForm, type: event.target.value })} placeholder="Type" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <input required value={assetForm.image} onChange={(event) => setAssetForm({ ...assetForm, image: event.target.value })} placeholder="Image URL" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <input value={assetForm.tags} onChange={(event) => setAssetForm({ ...assetForm, tags: event.target.value })} placeholder="Tags (comma separated)" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <input value={assetForm.cta} onChange={(event) => setAssetForm({ ...assetForm, cta: event.target.value })} placeholder="CTA" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <textarea value={assetForm.body} onChange={(event) => setAssetForm({ ...assetForm, body: event.target.value })} placeholder="Body paragraphs (one per line)" rows={4} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <textarea value={assetForm.highlights} onChange={(event) => setAssetForm({ ...assetForm, highlights: event.target.value })} placeholder="Highlights (one per line)" rows={3} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" checked={assetForm.featured} onChange={(event) => setAssetForm({ ...assetForm, featured: event.target.checked })} />
                Featured listing
              </label>
              <div className="flex gap-3">
                <button type="submit" className="rounded-full bg-cyan-400 px-4 py-2 font-semibold text-slate-950">Save asset</button>
                <button type="button" onClick={resetAssetForm} className="rounded-full border border-white/10 px-4 py-2 font-semibold text-slate-300">Reset</button>
              </div>
            </form>
          </section>

          <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">{editingStoryId ? 'Edit story' : 'Create story'}</h2>
            <form onSubmit={handleStorySubmit} className="mt-6 space-y-3 text-sm">
              <input required value={storyForm.title} onChange={(event) => setStoryForm({ ...storyForm, title: event.target.value })} placeholder="Title" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <textarea required value={storyForm.summary} onChange={(event) => setStoryForm({ ...storyForm, summary: event.target.value })} placeholder="Summary" rows={3} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <input required value={storyForm.category} onChange={(event) => setStoryForm({ ...storyForm, category: event.target.value })} placeholder="Category" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <input required value={storyForm.author} onChange={(event) => setStoryForm({ ...storyForm, author: event.target.value })} placeholder="Author" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <input required value={storyForm.readTime} onChange={(event) => setStoryForm({ ...storyForm, readTime: event.target.value })} placeholder="Read time" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <input required value={storyForm.image} onChange={(event) => setStoryForm({ ...storyForm, image: event.target.value })} placeholder="Image URL" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <textarea value={storyForm.body} onChange={(event) => setStoryForm({ ...storyForm, body: event.target.value })} placeholder="Body paragraphs (one per line)" rows={4} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <textarea value={storyForm.highlights} onChange={(event) => setStoryForm({ ...storyForm, highlights: event.target.value })} placeholder="Highlights (one per line)" rows={3} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white outline-none" />
              <div className="flex gap-3">
                <button type="submit" className="rounded-full bg-cyan-400 px-4 py-2 font-semibold text-slate-950">Save story</button>
                <button type="button" onClick={resetStoryForm} className="rounded-full border border-white/10 px-4 py-2 font-semibold text-slate-300">Reset</button>
              </div>
            </form>
          </section>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">Listings ({assets.length})</h2>
            {loading ? <p className="mt-4 text-sm text-slate-400">Loading...</p> : null}
            <div className="mt-6 space-y-3">
              {assets.map((asset) => (
                <div key={asset.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3">
                  <div>
                    <p className="font-semibold text-white">{asset.title}</p>
                    <p className="text-sm text-slate-400">{asset.category}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleAssetEdit(asset)} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm font-semibold text-cyan-200">Edit</button>
                    <button onClick={() => void handleAssetDelete(asset.id)} className="rounded-full border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-sm font-semibold text-rose-200">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">Stories ({stories.length})</h2>
            <div className="mt-6 space-y-3">
              {stories.map((story) => (
                <div key={story.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3">
                  <div>
                    <p className="font-semibold text-white">{story.title}</p>
                    <p className="text-sm text-slate-400">{story.category}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleStoryEdit(story)} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm font-semibold text-cyan-200">Edit</button>
                    <button onClick={() => void handleStoryDelete(story.id)} className="rounded-full border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-sm font-semibold text-rose-200">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
